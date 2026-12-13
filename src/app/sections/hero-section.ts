import {
  Component,
  DestroyRef,
  afterNextRender,
  inject,
  signal,
} from "@angular/core";
import {
  COPY,
  DESCRIPTION,
  ASSETS,
  START_OPTIONS,
} from "../content/site-content";
import { RouterLink } from "@angular/router";
import { Reveal } from "../reveal";
@Component({
  selector: "hero-section",
  standalone: true,
  imports: [Reveal, RouterLink],
  template: ` <section class="hero dark" aria-labelledby="hero-heading">
      <div class="container hero-grid">
        <div class="hero-copy">
          <p class="eyebrow desktop-eyebrow">{{ copy.heroEyebrow }}</p>
          <p class="mobile-eyebrow">
            For patients, families and care providers
          </p>
          <h1 id="hero-heading">
            Your health.<br />Care that feels
            <span class="rotator" aria-hidden="true">@for (word of
              words; track word; let i = $index) {
                <span
                  class="rotator-word"
                  [class.current]="i === wordIndex()"
                  >{{ word }}</span
                >
              }</span
            ><span class="sr-only">closer.</span>
          </h1>
          <p class="mobile-intro">
            Find a doctor, access care and stay on track with treatment — all in
            one place.
          </p>
        </div>
        <p class="intro" data-content="description">{{ description }}</p>
        <div class="actions">
          <a class="button primary" routerLink="/patients"
            ><span class="desktop-label">For patients and families</span
            ><span class="mobile-label">For patients</span></a
          ><a class="button outline" routerLink="/providers"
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
          <a routerLink="/" fragment="platform">Appointments</a
          ><a routerLink="/" fragment="platform">Medicines</a
          ><a routerLink="/" fragment="platform">Tests</a
          ><a routerLink="/patients" fragment="how">Follow-up</a>
        </nav>
      </div>
    </section>
    <section
      id="start"
      class="container start-wrap"
      aria-labelledby="start-title"
    >
      <div class="start-panel" reveal>
        <div class="start-heading">
          <h2 id="start-title">Start here</h2>
          <p>Choose the description that fits you.</p>
        </div>
        <div class="start-options">
          @for (item of options; track item.title; let i = $index) {
            <a [routerLink]="item.href" reveal [revealDelay]="i * 70"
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
  readonly words = ["closer", "simple", "human", "yours"];
  readonly wordIndex = signal(0);
  private readonly destroyRef = inject(DestroyRef);
  constructor() {
    afterNextRender(() => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const timer = setInterval(
        () => this.wordIndex.update((i) => (i + 1) % this.words.length),
        2600,
      );
      this.destroyRef.onDestroy(() => clearInterval(timer));
    });
  }
}
