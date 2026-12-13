import { Routes } from "@angular/router";
import { PAGES } from "./content/site-content";
import { HomePage } from "./pages/home";
import { PlatformPage } from "./pages/platform";
import { PatientsPage } from "./pages/patients";
import { ProvidersPage } from "./pages/providers";
import { SafetyPage } from "./pages/safety";
import { AboutPage } from "./pages/about";
import { FaqPage } from "./pages/faq";
import { NotFoundPage } from "./pages/not-found";
import { NewsPage } from "./pages/news";
import { ContactPage } from "./pages/contact";
import { PrivacyPage, TermsPage } from "./pages/legal";

export const routes: Routes = [
  { path: PAGES.home.path, component: HomePage, title: PAGES.home.title, pathMatch: "full" },
  { path: PAGES.platform.path, component: PlatformPage, title: PAGES.platform.title },
  { path: PAGES.patients.path, component: PatientsPage, title: PAGES.patients.title },
  { path: PAGES.providers.path, component: ProvidersPage, title: PAGES.providers.title },
  { path: PAGES.safety.path, component: SafetyPage, title: PAGES.safety.title },
  { path: PAGES.about.path, component: AboutPage, title: PAGES.about.title },
  { path: PAGES.faq.path, component: FaqPage, title: PAGES.faq.title },
  { path: PAGES.news.path, component: NewsPage, title: PAGES.news.title },
  { path: PAGES.contact.path, component: ContactPage, title: PAGES.contact.title },
  { path: PAGES.privacy.path, component: PrivacyPage, title: PAGES.privacy.title },
  { path: PAGES.terms.path, component: TermsPage, title: PAGES.terms.title },
  {
    path: PAGES.newsPost.path,
    loadComponent: () => import("./pages/news-post").then((m) => m.NewsPostPage),
    title: PAGES.newsPost.title,
  },
  {
    path: PAGES.admin.path,
    loadComponent: () => import("./pages/admin").then((m) => m.AdminPage),
    title: PAGES.admin.title,
  },
  { path: "**", component: NotFoundPage, title: PAGES.notFound.title },
];
