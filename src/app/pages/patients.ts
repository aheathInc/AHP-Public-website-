import { Component } from "@angular/core";
import { PAGES } from "../content/site-content";
import { PageHero } from "../page-hero";
import { NextSteps } from "../next-steps";
import { PatientIntro } from "../sections/patient-services";
import { HowItWorks } from "../sections/how-it-works";
import { PreventionSection } from "../sections/prevention-section";

@Component({
  selector: "patients-page",
  standalone: true,
  imports: [PageHero, PatientIntro, HowItWorks, PreventionSection, NextSteps],
  template: `<page-hero [page]="page" /><patient-intro /><how-it-works /><prevention-section /><next-steps current="/patients" />`,
})
export class PatientsPage {
  readonly page = PAGES.patients;
}
