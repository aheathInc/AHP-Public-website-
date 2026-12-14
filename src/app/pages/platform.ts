import { Component } from "@angular/core";
import { PAGES } from "../content/site-content";
import { PageHero } from "../page-hero";
import { NextSteps } from "../next-steps";
import { PlatformSection } from "../sections/patient-services";
import { HowItWorks } from "../sections/how-it-works";

@Component({
  selector: "platform-page",
  standalone: true,
  imports: [PageHero, PlatformSection, HowItWorks, NextSteps],
  template: `<page-hero [page]="page" /><platform-section /><how-it-works /><next-steps current="/platform" />`,
})
export class PlatformPage {
  readonly page = PAGES.platform;
}
