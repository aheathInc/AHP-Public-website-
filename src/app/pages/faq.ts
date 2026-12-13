import { Component } from "@angular/core";
import { PAGES } from "../content/site-content";
import { PageHero } from "../page-hero";
import { NextSteps } from "../next-steps";
import { FaqSection } from "../sections/faq-section";

@Component({
  selector: "faq-page",
  standalone: true,
  imports: [PageHero, FaqSection, NextSteps],
  template: `<page-hero [page]="page" /><faq-section [intro]="false" /><next-steps current="/faq" />`,
})
export class FaqPage {
  readonly page = PAGES.faq;
}
