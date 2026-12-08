import { Component } from "@angular/core";
import {
  PLATFORM_AREAS,
  COPY,
  AVAILABILITY,
  READINESS,
  DOWNLOAD_NOTICE,
  ASSETS,
} from "../content/site-content";
@Component({
  selector: "patient-services",
  standalone: true,
  template: ` <section
      id="platform"
      class="container section"
      aria-labelledby="platform-heading"
    >
      <p class="eyebrow">The platform</p>
      <h2 id="platform-heading">
        One connected journey, from first question to follow-up.
      </h2>
      <p class="lead">
        A-HEALTH connects patients, families and healthcare professionals across
        access to care, consultation, prescriptions, investigations, referrals
        and follow-up.
      </p>
      <div class="service-grid">
        @for (tile of tiles; track tile.title) {
          <article>
            <h3>{{ tile.title }}</h3>
            <p>{{ tile.text }}</p>
          </article>
        }
      </div>
      <p class="readiness">{{ readiness }} {{ availability }}</p>
    </section>
    <section
      id="p"
      class="container section patient-intro"
      aria-labelledby="patients-heading"
    >
      <div>
        <p class="eyebrow">For patients and families</p>
        <h2 id="patients-heading">
          Understand your care. Follow every next step.
        </h2>
        <p class="lead" id="how">
          {{ copy.patientLead }} Create your account, choose your care, and stay
          connected: review appointments, prescriptions and next steps in the
          app.
        </p>
        <p>{{ download }}</p>
      </div>
      <figure>
        <img
          [src]="assets + 'images/consultation.jpg'"
          width="1200"
          height="800"
          alt="Illustrative consultation between a healthcare professional and patient"
          loading="lazy"
          decoding="async"
        />
        <figcaption>
          Illustrative photograph, not an A-HEALTH clinician or facility.
        </figcaption>
      </figure>
    </section>`,
  styleUrl: "./patient-services.css",
})
export class PatientServices {
  readonly tiles = PLATFORM_AREAS;
  readonly copy = COPY;
  readonly availability = AVAILABILITY;
  readonly readiness = READINESS;
  readonly download = DOWNLOAD_NOTICE;
  readonly assets = ASSETS;
}
