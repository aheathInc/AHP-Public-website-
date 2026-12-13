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
  ],
  template: `<hero-section /><founder-statement /><platform-section
    /><patient-intro [link]="true" /><provider-section [link]="true"
    /><prevention-section /><about-section [link]="true" />`,
})
export class HomePage {}
