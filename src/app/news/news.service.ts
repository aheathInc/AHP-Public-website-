import { Injectable } from "@angular/core";
import type { SupabaseClient, Session } from "@supabase/supabase-js";
import { NEWS_BACKEND } from "../content/news-config";

export type PostKind = "news" | "announcement";
export interface Post {
  id: string;
  slug: string;
  kind: PostKind;
  title: string;
  summary: string;
  body: string;
  cover_url: string | null;
  cover_alt: string;
  published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}
export type PostDraft = Pick<
  Post,
  "slug" | "kind" | "title" | "summary" | "body" | "cover_url" | "cover_alt" | "published"
>;

const LIST_FIELDS =
  "id,slug,kind,title,summary,cover_url,cover_alt,published,published_at,created_at,updated_at";

declare global {
  interface Window {
    /** Set by scripts/prerender.mjs so build-time snapshots never bake in live news. */
    __PRERENDER__?: boolean;
  }
}

export const newsEnabled = () => !!(NEWS_BACKEND.url && NEWS_BACKEND.anonKey);

/**
 * Reads published posts straight from Supabase's REST API (no extra library
 * on public pages), and loads the Supabase client only for the admin screen.
 */
@Injectable({ providedIn: "root" })
export class NewsService {
  private client?: Promise<SupabaseClient>;

  private async get<T>(query: string): Promise<T> {
    if (typeof window !== "undefined" && window.__PRERENDER__)
      return new Promise<T>(() => {}); // stay in the loading state
    const res = await fetch(`${NEWS_BACKEND.url}/rest/v1/posts?${query}`, {
      headers: {
        apikey: NEWS_BACKEND.anonKey,
        Authorization: `Bearer ${NEWS_BACKEND.anonKey}`,
      },
    });
    // 404: the news tables haven't been created yet (supabase/schema.sql), so there is no news.
    if (res.status === 404 || res.status === 401) return [] as T;
    if (!res.ok) throw new Error(`News request failed (${res.status})`);
    return res.json();
  }

  /** Published posts, newest first. */
  latest(limit = 50): Promise<Post[]> {
    if (!newsEnabled()) return Promise.resolve([]);
    return this.get<Post[]>(
      `select=${LIST_FIELDS}&published=eq.true&order=published_at.desc&limit=${limit}`,
    );
  }

  /** One published post by its slug, or null. */
  async bySlug(slug: string): Promise<Post | null> {
    if (typeof window !== "undefined" && window.__PRERENDER__)
      return new Promise<Post | null>(() => {});
    if (!newsEnabled() || !/^[a-z0-9-]{1,120}$/.test(slug)) return null;
    const rows = await this.get<Post[]>(
      `select=*&published=eq.true&slug=eq.${encodeURIComponent(slug)}&limit=1`,
    );
    return rows[0] ?? null;
  }

  // ---- Admin (signed-in) ----

  supabase(): Promise<SupabaseClient> {
    this.client ??= import("@supabase/supabase-js").then(({ createClient }) =>
      createClient(NEWS_BACKEND.url, NEWS_BACKEND.anonKey, {
        auth: { persistSession: true, autoRefreshToken: true },
      }),
    );
    return this.client;
  }

  async session(): Promise<Session | null> {
    const { data } = await (await this.supabase()).auth.getSession();
    return data.session;
  }

  async signIn(email: string, password: string) {
    const { error } = await (await this.supabase()).auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
  }

  async signOut() {
    await (await this.supabase()).auth.signOut();
  }

  async isAdmin(): Promise<boolean> {
    const { data, error } = await (await this.supabase()).rpc("is_admin");
    if (error) throw error;
    return data === true;
  }

  async all(): Promise<Post[]> {
    const { data, error } = await (await this.supabase())
      .from("posts")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return data as Post[];
  }

  async save(id: string | null, draft: PostDraft): Promise<Post> {
    const sb = await this.supabase();
    const query = id
      ? sb.from("posts").update(draft).eq("id", id)
      : sb.from("posts").insert(draft);
    const { data, error } = await query.select().single();
    if (error) throw error;
    return data as Post;
  }

  async remove(id: string) {
    const { error } = await (await this.supabase())
      .from("posts")
      .delete()
      .eq("id", id);
    if (error) throw error;
  }

  async uploadImage(file: File): Promise<string> {
    const sb = await this.supabase();
    const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
    const path = `${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}.${ext}`;
    const { error } = await sb.storage
      .from("news-images")
      .upload(path, file, { contentType: file.type, upsert: false });
    if (error) throw error;
    return sb.storage.from("news-images").getPublicUrl(path).data.publicUrl;
  }
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/, "");
}

export function formatDate(iso: string | null): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
