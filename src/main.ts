import { bootstrapApplication } from "@angular/platform-browser";
import {
  provideRouter,
  withInMemoryScrolling,
  withViewTransitions,
} from "@angular/router";
import { AppComponent } from "./app/app.component";
import { routes } from "./app/app.routes";

const reduceMotion =
  typeof matchMedia === "function" &&
  matchMedia("(prefers-reduced-motion: reduce)").matches;

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(
      routes,
      withInMemoryScrolling({
        anchorScrolling: "enabled",
        scrollPositionRestoration: "enabled",
      }),
      ...(reduceMotion ? [] : [withViewTransitions({ skipInitialTransition: true })]),
    ),
  ],
}).catch(() => console.error("Unable to start A-HEALTH website."));
