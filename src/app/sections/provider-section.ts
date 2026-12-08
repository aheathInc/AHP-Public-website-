import { Component } from "@angular/core";
import { COPY, PROVIDERS } from "../content/site-content";
@Component({
  selector: "provider-section",
  standalone: true,
  template: `<section
    id="pr"
    class="providers"
    aria-labelledby="providers-heading"
  >
    <div class="container">
      <div class="heading">
        <p class="eyebrow">For providers</p>
        <h2 id="providers-heading">
          Coordinate care across the whole journey.
        </h2>
        <p class="lead">{{ copy.providerLead }}</p>
      </div>
      <div class="cards">
        @for (provider of providers; track provider.title) {
          <article>
            <h3>{{ provider.title }}</h3>
            <p>{{ provider.text }}</p>
          </article>
        }
      </div>
    </div>
  </section>`,
  styleUrl: "./provider-section.css",
})
export class ProviderSection {
  readonly copy = COPY;
  readonly providers = PROVIDERS;
}
