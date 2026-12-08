import { Component } from "@angular/core";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { HeroSection } from "./sections/hero-section";
import { SafetySection } from "./sections/safety-section";
import { PatientServices } from "./sections/patient-services";
import { ProviderSection } from "./sections/provider-section";

import { AboutSection } from "./sections/about-section";
import { FounderStatement } from "./sections/founder-statement";
import { FaqSection } from "./sections/faq-section";
@Component({
  selector: "app-root",
  standalone: true,
  imports: [
    SiteHeader,
    SiteFooter,
    HeroSection,
    SafetySection,
    PatientServices,
    ProviderSection,

    AboutSection,
    FounderStatement,
    FaqSection,
  ],
  template: `<a class="skip-link" href="#main">Skip to content</a
    ><site-header />
    <main id="main" tabindex="-1">
      <hero-section /><founder-statement /><patient-services /><provider-section /><safety-section /><about-section /><faq-section />
    </main>
    <site-footer />`,
})
export class AppComponent {}
