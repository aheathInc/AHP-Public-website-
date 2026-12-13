import { Component } from "@angular/core";
import { PAGES } from "../content/site-content";
import { PageHero } from "../page-hero";
import { NextSteps } from "../next-steps";
import { ProviderSection } from "../sections/provider-section";
import { PlatformSection } from "../sections/patient-services";

@Component({
  selector: "providers-page",
  standalone: true,
  imports: [PageHero, ProviderSection, PlatformSection, NextSteps],
  template: `<page-hero [page]="page" /><provider-section [intro]="false" /><platform-section /><next-steps current="/providers" />`,
})
export class ProvidersPage {
  readonly page = PAGES.providers;
}
