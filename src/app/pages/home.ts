import { Component } from "@angular/core";
import { HeroSection } from "../sections/hero-section";
import { FounderStatement } from "../sections/founder-statement";
import {
  PatientIntro,
  PlatformSection,
} from "../sections/patient-services";
import { PreventionSection } from "../sections/prevention-section";
import { ProviderSection } from "../sections/provider-section";
import { AboutSection } from "../sections/about-section";
import { LatestNews } from "../news/latest-news";

@Component({
  selector: "home-page",
  standalone: true,
  imports: [
    HeroSection,
    FounderStatement,
    PlatformSection,
    PatientIntro,
    PreventionSection,
    ProviderSection,
    AboutSection,
    LatestNews,
  ],
  template: `<hero-section /><founder-statement /><platform-section
    /><patient-intro [link]="true" /><provider-section [link]="true"
    /><prevention-section /><about-section [link]="true" /><latest-news />`,
})
export class HomePage {}
