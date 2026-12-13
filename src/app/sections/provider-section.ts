import { Component, input } from "@angular/core";
import { RouterLink } from "@angular/router";
import { COPY, PROVIDERS } from "../content/site-content";
import { Reveal } from "../reveal";
@Component({
  selector: "provider-section",
  standalone: true,
  imports: [Reveal, RouterLink],
  template: `<section
    id="pr"
    class="providers"
    aria-labelledby="providers-heading"
  >
    <div class="container">
      <div class="heading" reveal>
        <p class="eyebrow">{{ intro() ? "For providers" : "Who it supports" }}</p>
        <h2 id="providers-heading">
          Coordinate care across the whole journey.
        </h2>
        @if (intro()) {
          <p class="lead">{{ copy.providerLead }}</p>
        }
      </div>
      <div class="cards">
        @for (provider of providers; track provider.title; let i = $index) {
          <article reveal [revealDelay]="i * 70">
            <h3>{{ provider.title }}</h3>
            <p>{{ provider.text }}</p>
          </article>
        }
      </div>
      @if (link()) {
        <p class="more" reveal>
          <a class="text-link" routerLink="/providers"
            >See how A-HEALTH supports providers<span aria-hidden="true">
              →</span
            ></a
          >
        </p>
      }
    </div>
  </section>`,
  styleUrl: "./provider-section.css",
})
export class ProviderSection {
  readonly copy = COPY;
  readonly providers = PROVIDERS;
  readonly intro = input(true);
  readonly link = input(false);
}
