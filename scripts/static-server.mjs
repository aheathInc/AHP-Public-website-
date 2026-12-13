import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
import { readFileSync, existsSync } from "node:fs";
// Apply the same security headers the production host sends (vercel.json),
// so local checks catch anything the Content-Security-Policy would block.
const hostHeaders = existsSync("vercel.json")
  ? Object.fromEntries(
      (JSON.parse(readFileSync("vercel.json", "utf8")).headers ?? [])
        .filter((h) => h.source === "/(.*)")
        .flatMap((h) => h.headers)
        .filter((h) => h.key !== "Strict-Transport-Security")
        .map((h) => [h.key, h.value]),
    )
  : {};
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
};
const isFile = (file) =>
  stat(file).then(
    (s) => s.isFile(),
    () => false,
  );
/**
 * Serves a static build the way common hosts do (Vercel, Netlify, Cloudflare
 * Pages, GitHub Pages): /about serves about/index.html, and unknown paths get
 * 404.html with status 404. With `fallback`, unknown page paths get that file
 * with status 200 instead, which the prerender step uses to render each route.
 */
export function serve(root, port = 0, { fallback } = {}) {
  const base = resolve(root);
  const server = createServer(async (req, res) => {
    try {
      const url = new URL(req.url, "http://localhost");
      const pathname = decodeURIComponent(url.pathname);
      let file = resolve(base, "." + pathname);
      if (file !== base && !file.startsWith(base + sep)) {
        res.writeHead(403).end();
        return;
      }
      let status = 200;
      if (!(await isFile(file))) {
        const index = resolve(file, "index.html");
        if (await isFile(index)) file = index;
        else if (fallback && !extname(pathname))
          file = resolve(base, fallback);
        else if (await isFile(resolve(base, "404.html"))) {
          file = resolve(base, "404.html");
          status = 404;
        } else {
          res.writeHead(404).end();
          return;
        }
      }
      res.writeHead(status, {
        ...(fallback ? {} : hostHeaders),
        "Content-Type": types[extname(file)] || "application/octet-stream",
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      });
      res.end(await readFile(file));
    } catch {
      res.writeHead(404).end();
    }
  });
  return new Promise((resolve) =>
    server.listen(port, "127.0.0.1", () => resolve(server)),
  );
}
if (process.argv[1]?.endsWith("static-server.mjs")) {
  const server = await serve(
    process.argv[2] || "dist/public-web/browser",
    Number(process.argv[3] || 4301),
  );
  console.log(`Static preview http://127.0.0.1:${server.address().port}`);
}
