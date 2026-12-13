import { Component } from "@angular/core";
import { PAGES } from "../content/site-content";
import { PageHero } from "../page-hero";
import { NextSteps } from "../next-steps";

@Component({
  selector: "not-found-page",
  standalone: true,
  imports: [PageHero, NextSteps],
  template: `<page-hero [page]="page" /><next-steps />`,
})
export class NotFoundPage {
  readonly page = PAGES.notFound;
}
