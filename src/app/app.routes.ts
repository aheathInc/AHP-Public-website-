import { Routes } from "@angular/router";
import { PAGES } from "./content/site-content";
import { HomePage } from "./pages/home";
import { PatientsPage } from "./pages/patients";
import { ProvidersPage } from "./pages/providers";
import { SafetyPage } from "./pages/safety";
import { AboutPage } from "./pages/about";
import { FaqPage } from "./pages/faq";
import { NotFoundPage } from "./pages/not-found";

export const routes: Routes = [
  { path: PAGES.home.path, component: HomePage, title: PAGES.home.title, pathMatch: "full" },
  { path: PAGES.patients.path, component: PatientsPage, title: PAGES.patients.title },
  { path: PAGES.providers.path, component: ProvidersPage, title: PAGES.providers.title },
  { path: PAGES.safety.path, component: SafetyPage, title: PAGES.safety.title },
  { path: PAGES.about.path, component: AboutPage, title: PAGES.about.title },
  { path: PAGES.faq.path, component: FaqPage, title: PAGES.faq.title },
  { path: "**", component: NotFoundPage, title: PAGES.notFound.title },
];
