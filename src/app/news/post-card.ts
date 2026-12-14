import { Component, input } from "@angular/core";
import { RouterLink } from "@angular/router";
import { Post, formatDate } from "./news.service";

@Component({
  selector: "post-card",
  standalone: true,
  imports: [RouterLink],
  template: `<article class="card" [class.featured]="featured()">
    @if (post().cover_url) {
      <img
        [src]="post().cover_url"
        [alt]="post().cover_alt"
        loading="lazy"
        decoding="async"
      />
    }
    <div class="content">
      <p class="meta">
        <span class="kind" [class.announcement]="post().kind === 'announcement'">{{
          post().kind === "announcement" ? "Announcement" : "News"
        }}</span>
        <time [attr.datetime]="post().published_at">{{ date(post().published_at) }}</time>
      </p>
      <h3>
        <a routerLink="/news/post" [queryParams]="{ slug: post().slug }">{{
          post().title
        }}</a>
      </h3>
      @if (post().summary) {
        <p class="summary">{{ post().summary }}</p>
      }
      <span class="more" aria-hidden="true">Read more →</span>
    </div>
  </article>`,
  styles: `
    .card {
      position: relative;
      display: flex;
      flex-direction: column;
      height: 100%;
      background: white;
      border: 1px solid var(--line);
      border-radius: 10px;
      overflow: hidden;
      transition:
        transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
        box-shadow 0.35s ease,
        border-color 0.2s ease;
    }
    .card:hover {
      transform: translateY(-4px);
      border-color: var(--teal);
      box-shadow: 0 18px 36px rgba(11, 38, 66, 0.1);
    }
    .card:focus-within {
      border-color: var(--teal);
    }
    img {
      width: 100%;
      aspect-ratio: 16 / 9;
      object-fit: cover;
      transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .card:hover img {
      transform: scale(1.03);
    }
    .content {
      display: flex;
      flex-direction: column;
      flex: 1;
      padding: 24px 26px 26px;
    }
    .meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 12px;
      margin: 0 0 12px;
      font-size: 14px;
      color: var(--ink-mute);
    }
    .kind {
      padding: 2px 10px;
      border-radius: 999px;
      background: var(--sky);
      color: var(--navy);
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }
    .kind.announcement {
      background: var(--mint);
      color: var(--teal-text);
    }
    h3 {
      margin: 0 0 10px;
      font-size: 21px;
      line-height: 1.3;
      overflow-wrap: anywhere;
    }
    .featured h3 {
      font-size: clamp(24px, 2.4vw, 30px);
    }
    h3 a {
      text-decoration: none;
    }
    /* Whole card is clickable through the heading link. */
    h3 a::after {
      content: "";
      position: absolute;
      inset: 0;
    }
    .summary {
      margin: 0 0 18px;
      color: var(--ink-soft);
      font-size: 15px;
    }
    .more {
      margin-top: auto;
      color: var(--teal-text);
      font-weight: 700;
      font-size: 15px;
    }
  `,
})
export class PostCard {
  readonly post = input.required<Post>();
  readonly featured = input(false);
  readonly date = formatDate;
}
