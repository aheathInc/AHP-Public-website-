import { Component, DestroyRef, inject, signal } from "@angular/core";
import { Title } from "@angular/platform-browser";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { PAGES } from "../content/site-content";
import { Reveal } from "../reveal";
import { NewsService, Post, formatDate } from "../news/news.service";
import { PostBody } from "../news/post-body";

type State = "loading" | "ready" | "missing" | "error";

@Component({
  selector: "news-post-page",
  standalone: true,
  imports: [RouterLink, Reveal, PostBody],
  template: `<section class="post-hero dark" aria-labelledby="page-heading">
      <div class="container inner">
        <nav class="crumbs" aria-label="Breadcrumb">
          <ol>
            <li><a routerLink="/">Home</a></li>
            <li><a routerLink="/news">News</a></li>
            <li aria-current="page">{{ post()?.title || "Article" }}</li>
          </ol>
        </nav>
        @switch (state()) {
          @case ("ready") {
            <p class="meta" reveal>
              <span>{{
                post()!.kind === "announcement" ? "Announcement" : "News"
              }}</span>
              <time [attr.datetime]="post()!.published_at">{{
                date(post()!.published_at)
              }}</time>
            </p>
            <h1 id="page-heading" reveal [revealDelay]="80">{{ post()!.title }}</h1>
            @if (post()!.summary) {
              <p class="lead-text" reveal [revealDelay]="160">
                {{ post()!.summary }}
              </p>
            }
          }
          @case ("missing") {
            <h1 id="page-heading">We couldn’t find that article.</h1>
            <p class="lead-text">It may have been moved or unpublished.</p>
          }
          @case ("error") {
            <h1 id="page-heading">This article couldn’t be loaded.</h1>
            <p class="lead-text">Please try again later.</p>
          }
          @default {
            <h1 id="page-heading" aria-busy="true">Loading article…</h1>
          }
        }
      </div>
    </section>
    <div class="container article">
      @if (state() === "ready") {
        @if (post()!.cover_url) {
          <img
            class="cover"
            [src]="post()!.cover_url"
            [alt]="post()!.cover_alt"
            reveal
          />
        }
        <post-body [body]="post()!.body" reveal [revealDelay]="120" />
      }
      <p class="back">
        <a class="text-link" routerLink="/news"
          ><span aria-hidden="true">← </span>All news</a
        >
      </p>
    </div>`,
  styles: `
    .post-hero {
      padding: clamp(48px, 6vw, 88px) 0 clamp(56px, 7vw, 96px);
    }
    .inner {
      max-width: 900px;
    }
    .crumbs ol {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      list-style: none;
      margin: 0 0 28px;
      padding: 0;
      font-size: 14px;
      color: var(--on-dark);
    }
    .crumbs li + li::before {
      content: "/";
      margin-right: 8px;
      opacity: 0.6;
    }
    .crumbs a {
      color: white;
    }
    .meta {
      display: flex;
      gap: 14px;
      margin: 0 0 16px;
      color: var(--teal-bright);
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
    }
    h1 {
      margin: 0 0 20px;
      font-size: clamp(34px, 4.6vw, 58px);
      line-height: 1.06;
      letter-spacing: -0.03em;
      font-weight: 800;
      text-wrap: balance;
      overflow-wrap: anywhere;
    }
    .lead-text {
      margin: 0;
      color: var(--on-dark);
      font-size: clamp(18px, 1.6vw, 20px);
      line-height: 1.65;
    }
    .article {
      max-width: 900px;
      padding-block: clamp(40px, 6vw, 72px);
    }
    .cover {
      width: 100%;
      border-radius: 12px;
      margin: 0 0 40px;
    }
    .back {
      margin: 40px 0 0;
    }
  `,
})
export class NewsPostPage {
  readonly state = signal<State>("loading");
  readonly post = signal<Post | null>(null);
  readonly date = formatDate;
  private readonly news = inject(NewsService);
  private readonly title = inject(Title);

  constructor() {
    const sub = inject(ActivatedRoute).queryParamMap.subscribe((params) =>
      this.load(params.get("slug") ?? ""),
    );
    inject(DestroyRef).onDestroy(() => sub.unsubscribe());
  }

  private async load(slug: string) {
    this.state.set("loading");
    try {
      const post = await this.news.bySlug(slug);
      this.post.set(post);
      this.state.set(post ? "ready" : "missing");
      this.title.setTitle(
        post ? `${post.title} | AFRONEOHEALTH · A-HEALTH` : PAGES.newsPost.title,
      );
    } catch {
      this.state.set("error");
    }
  }
}
