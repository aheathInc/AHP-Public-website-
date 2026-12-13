import { Component } from "@angular/core";
import { PAGES } from "../content/site-content";
import { PageHero } from "../page-hero";
import { NextSteps } from "../next-steps";
import { NewsList } from "../news/news-list";

@Component({
  selector: "news-page",
  standalone: true,
  imports: [PageHero, NewsList, NextSteps],
  template: `<page-hero [page]="page" />
    <section class="container section" aria-labelledby="all-news-heading">
      <h2 id="all-news-heading" class="sr-only">All posts</h2>
      <news-list [feature]="true" />
    </section>
    <next-steps current="/news" />`,
})
export class NewsPage {
  readonly page = PAGES.news;
}
