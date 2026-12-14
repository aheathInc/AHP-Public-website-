import { Component, input } from "@angular/core";
import { RouterLink } from "@angular/router";
import { PLATFORM_AREAS, COPY, ASSETS } from "../content/site-content";
import { Reveal } from "../reveal";
import { Parallax } from "../parallax";
@Component({
  selector: "platform-section",
  standalone: true,
  imports: [Reveal],
  template: ` <section
      id="platform"
      class="container section"
      aria-labelledby="platform-heading"
    >
      <p class="eyebrow" reveal>The platform</p>
      <h2 id="platform-heading" reveal [revealDelay]="60">
        One connected journey, from first question to follow-up.
      </h2>
      <p class="lead" reveal [revealDelay]="120">
        A-HEALTH connects patients, families and healthcare professionals across
        access to care, consultation, prescriptions, investigations, referrals
        and follow-up.
      </p>
      <div class="service-grid">
        @for (tile of tiles; track tile.title; let i = $index) {
          <article reveal [revealDelay]="i * 70">
            <h3>{{ tile.title }}</h3>
            <p>{{ tile.text }}</p>
          </article>
        }
      </div>
    </section>`,
  styleUrl: "./patient-services.css",
})
export class PlatformSection {
  readonly tiles = PLATFORM_AREAS;
}

@Component({
  selector: "patient-intro",
  standalone: true,
  imports: [Reveal, Parallax, RouterLink],
  template: `<section
      id="p"
      class="container section patient-intro"
      aria-labelledby="patients-heading"
    >
      <div reveal>
        <p class="eyebrow">For patients and families</p>
        <h2 id="patients-heading">
          Understand your care. Follow every next step.
        </h2>
        <p>{{ copy.patientLead }} Create your account, choose your care, and stay
          connected: review appointments, prescriptions and next steps in the
          app.
        </p>
        @if (link()) {
          <a class="text-link" routerLink="/patients"
            >Explore care for patients and families<span aria-hidden="true">
              →</span
            ></a
          >
        }
      </div>
      <figure parallax [parallax]="0.06">
        <img
          [src]="assets + 'images/consultation.jpg'"
          width="1200"
          height="800"
          alt="Illustrative consultation between a healthcare professional and patient"
          loading="lazy"
          decoding="async"
        />
      </figure>
    </section>`,
  styleUrl: "./patient-services.css",
})
export class PatientIntro {
  /** Show a link to the patients page (used on the home page). */
  readonly link = input(false);
  readonly copy = COPY;
  readonly assets = ASSETS;
}
