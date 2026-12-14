import { Component } from "@angular/core";
import { HeroSection } from "../sections/hero-section";
import { FounderStatement } from "../sections/founder-statement";
import {
  PatientIntro,
  PlatformSection,
} from "../sections/patient-services";
import { ProviderSection } from "../sections/provider-section";
import { AboutSection } from "../sections/about-section";
import { SafetySection } from "../sections/safety-section";
import { FaqSection } from "../sections/faq-section";
import { LatestNews } from "../news/latest-news";
import { OfficeBand } from "../office-band";

@Component({
  selector: "home-page",
  standalone: true,
  imports: [
    HeroSection,
    FounderStatement,
    PlatformSection,
    PatientIntro,
    ProviderSection,
    AboutSection,
    LatestNews,
    SafetySection,
    FaqSection,
    OfficeBand,
  ],
  // Same order as the original one-page site, with the latest news added.
  template: `<hero-section /><founder-statement /><platform-section
    /><patient-intro [link]="true" /><provider-section [link]="true"
    /><safety-section /><about-section [link]="true" /><latest-news
    /><faq-section /><office-band />`,
})
export class HomePage {}
