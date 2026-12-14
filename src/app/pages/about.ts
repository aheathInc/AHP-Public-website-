import { Component } from "@angular/core";
import { PAGES } from "../content/site-content";
import { PageHero } from "../page-hero";
import { NextSteps } from "../next-steps";
import { AboutSection } from "../sections/about-section";
import { FounderStatement } from "../sections/founder-statement";

@Component({
  selector: "about-page",
  standalone: true,
  imports: [PageHero, AboutSection, FounderStatement, NextSteps],
  template: `<page-hero [page]="page" /><about-section [intro]="false" /><founder-statement [open]="true" /><next-steps current="/about" />`,
})
export class AboutPage {
  readonly page = PAGES.about;
}
