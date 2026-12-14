import { Component } from "@angular/core";
import { PAGES } from "../content/site-content";
import { PageHero } from "../page-hero";
import { NextSteps } from "../next-steps";
import { SafetySection } from "../sections/safety-section";

@Component({
  selector: "safety-page",
  standalone: true,
  imports: [PageHero, SafetySection, NextSteps],
  template: `<page-hero [page]="page" /><safety-section [intro]="false" /><next-steps current="/safety" />`,
})
export class SafetyPage {
  readonly page = PAGES.safety;
}
