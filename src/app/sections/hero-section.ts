import { Component } from "@angular/core";
import {
  COPY,
  DESCRIPTION,
  ASSETS,
  START_OPTIONS,
} from "../content/site-content";
@Component({
  selector: "hero-section",
  standalone: true,
  template: ` <section class="hero dark" aria-labelledby="hero-heading">
      <div class="container hero-grid">
        <div class="hero-copy">
          <p class="eyebrow desktop-eyebrow">{{ copy.heroEyebrow }}</p>
          <p class="mobile-eyebrow">
            For patients, families and care providers
          </p>
          <h1 id="hero-heading">
            Your health.<br />Care that feels <span>closer.</span>
          </h1>
          <p class="mobile-intro">
            Find a doctor, access care and stay on track with treatment — all in
            one place.
          </p>
        </div>
        <p class="intro" data-content="description">{{ description }}</p>
        <div class="actions">
          <a class="button primary" href="#p"
            ><span class="desktop-label">For patients and families</span
            ><span class="mobile-label">For patients</span></a
          ><a class="button outline" href="#pr"
            >For providers<span class="mobile-label" aria-hidden="true">
              ›</span
            ></a
          >
        </div>
        <figure class="hero-photo">
          <img
            [src]="assets + 'images/care.webp'"
            alt="Healthcare professional using a phone, illustrating digital care"
            width="1200"
            height="800"
            fetchpriority="high"
          />
          <figcaption>Illustrative photograph.</figcaption>
        </figure>
        <nav class="quick-links" aria-label="Explore patient care">
          <a href="#platform">Appointments</a><a href="#platform">Medicines</a
          ><a href="#platform">Tests</a><a href="#how">Follow-up</a>
        </nav>
      </div>
    </section>
    <section
      id="start"
      class="container start-wrap"
      aria-labelledby="start-title"
    >
      <div class="start-panel">
        <div class="start-heading">
          <h2 id="start-title">Start here</h2>
          <p>Choose the description that fits you.</p>
        </div>
        <div class="start-options">
          @for (item of options; track item.title) {
            <a [href]="item.href"
              ><h3>{{ item.title }}</h3>
              <p>{{ item.text }}</p></a
            >
          }
        </div>
      </div>
    </section>`,
  styleUrl: "./hero-section.css",
})
export class HeroSection {
  readonly copy = COPY;
  readonly description = DESCRIPTION;
  readonly assets = ASSETS;
  readonly options = START_OPTIONS;
}
