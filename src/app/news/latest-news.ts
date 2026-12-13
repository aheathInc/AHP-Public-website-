import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";
import { Reveal } from "../reveal";
import { NewsList } from "./news-list";

/** "Latest news" block for the home page. */
@Component({
  selector: "latest-news",
  standalone: true,
  imports: [NewsList, RouterLink, Reveal],
  template: `<section
    id="news"
    class="container section"
    aria-labelledby="latest-news-heading"
  >
    <div class="top">
      <div reveal>
        <p class="eyebrow">Newsroom</p>
        <h2 id="latest-news-heading">Latest news and announcements.</h2>
      </div>
      <a class="text-link" routerLink="/news" reveal
        >All news<span aria-hidden="true"> →</span></a
      >
    </div>
    <news-list [limit]="3" />
  </section>`,
  styles: `
    .top {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: end;
      gap: 16px;
      margin-bottom: 32px;
    }
    h2 {
      margin-bottom: 0;
    }
  `,
})
export class LatestNews {}
