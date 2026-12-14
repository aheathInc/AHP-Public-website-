import { Component, DestroyRef, afterNextRender, inject } from "@angular/core";
import { DOCUMENT } from "@angular/common";
import { NavigationEnd, Router, RouterOutlet } from "@angular/router";
import { filter } from "rxjs";
import { PAGES, PUBLIC_URL, describe } from "./content/site-content";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [SiteHeader, SiteFooter, RouterOutlet],
  template: `<a class="skip-link" href="#main" (click)="skip($event)"
      >Skip to content</a
    ><site-header />
    <main id="main" tabindex="-1"><router-outlet /></main>
    <site-footer />`,
})
export class AppComponent {
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);

  constructor() {
    let first = true;
    const sub = this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        this.updateCanonical(e.urlAfterRedirects);
        // Move focus to the new page for keyboard and screen reader users,
        // but not on first load or when jumping to a section on a page.
        if (!first && !e.urlAfterRedirects.includes("#"))
          this.document
            .getElementById("main")
            ?.focus({ preventScroll: true });
        first = false;
      });
    inject(DestroyRef).onDestroy(() => sub.unsubscribe());
    afterNextRender(() =>
      this.document.documentElement.classList.add("motion-ready"),
    );
  }

  skip(event: Event) {
    event.preventDefault();
    const main = this.document.getElementById("main");
    main?.focus();
    main?.scrollIntoView();
  }

  private updateCanonical(url: string) {
    const path = url.split(/[?#]/)[0].replace(/^\//, "");
    const route =
      this.router.config.find((r) => r.path === path) ??
      this.router.config.find((r) => r.path === "**");
    const known = route?.path !== "**";
    const href = new URL(known ? path : "", PUBLIC_URL).href;
    this.document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", href);
    this.document
      .querySelector('meta[property="og:url"]')
      ?.setAttribute("content", href);
    const title = typeof route?.title === "string" ? route.title : "";
    for (const sel of ['meta[property="og:title"]', 'meta[name="twitter:title"]'])
      this.document.querySelector(sel)?.setAttribute("content", title);
    const description = describe(known ? path : PAGES.notFound.path);
    for (const sel of [
      'meta[name="description"]',
      'meta[property="og:description"]',
      'meta[name="twitter:description"]',
    ])
      this.document.querySelector(sel)?.setAttribute("content", description);
  }
}
