import { Component, OnInit, inject, input, signal } from "@angular/core";
import { Reveal } from "../reveal";
import { NewsService, Post } from "./news.service";
import { PostCard } from "./post-card";

type State = "loading" | "ready" | "error";

/** Grid of published posts with loading, empty and error states. */
@Component({
  selector: "news-list",
  standalone: true,
  imports: [PostCard, Reveal],
  template: `<div aria-live="polite" [attr.aria-busy]="state() === 'loading'">
    @switch (state()) {
      @case ("loading") {
        <div class="grid" aria-hidden="true">
          @for (i of skeletons(); track i) {
            <div class="skeleton"><span></span><span></span><span></span></div>
          }
        </div>
        <p class="sr-only">Loading news…</p>
      }
      @case ("error") {
        <p class="note">
          News couldn’t be loaded just now. Please try again later.
        </p>
      }
      @default {
        @if (posts().length) {
          <div class="grid">
            @for (post of posts(); track post.id; let i = $index) {
              <div reveal [revealDelay]="(i % 3) * 80">
                <post-card [post]="post" [featured]="feature() && i === 0" />
              </div>
            }
          </div>
        } @else {
          <p class="note">{{ empty() }}</p>
        }
      }
    }
  </div>`,
  styles: `
    .grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 20px;
    }
    .note {
      padding: 32px;
      border: 1px dashed var(--line);
      border-radius: 10px;
      color: var(--ink-soft);
      background: white;
      margin: 0;
    }
    .skeleton {
      display: grid;
      gap: 12px;
      padding: 26px;
      min-height: 220px;
      border: 1px solid var(--line);
      border-radius: 10px;
      background: white;
    }
    .skeleton span {
      display: block;
      height: 14px;
      border-radius: 7px;
      background: linear-gradient(90deg, #eef1ee 25%, #f6f8f6 50%, #eef1ee 75%);
      background-size: 200% 100%;
      animation: shimmer 1.4s linear infinite;
    }
    .skeleton span:first-child {
      width: 35%;
    }
    .skeleton span:nth-child(2) {
      height: 24px;
      width: 85%;
    }
    @keyframes shimmer {
      to {
        background-position: -200% 0;
      }
    }
    @media (max-width: 1023px) {
      .grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
    @media (max-width: 639px) {
      .grid {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  `,
})
export class NewsList implements OnInit {
  readonly limit = input(50);
  readonly feature = input(false);
  readonly empty = input("No news yet. Check back soon.");
  readonly state = signal<State>("loading");
  readonly posts = signal<Post[]>([]);
  readonly skeletons = signal([0, 1, 2]);
  private readonly news = inject(NewsService);

  async ngOnInit() {
    this.skeletons.set([0, 1, 2].slice(0, Math.min(3, this.limit())));
    try {
      this.posts.set(await this.news.latest(this.limit()));
      this.state.set("ready");
    } catch {
      this.state.set("error");
    }
  }
}
