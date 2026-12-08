import { Component } from "@angular/core";
import { COPY, ASSETS } from "../content/site-content";
@Component({
  selector: "prevention-section",
  standalone: true,
  template: `<section
    class="container section two-col"
    aria-labelledby="prevention-heading"
  >
    <figure>
      <picture
        ><source [srcset]="assets + 'images/care.webp'" type="image/webp" />
        <img
          [src]="assets + 'images/care.jpg'"
          alt="Healthcare professional using a phone, illustrating digital care"
          width="1200"
          height="800"
          loading="lazy"
          decoding="async"
      /></picture>
      <figcaption>
        Illustrative photograph, not an A-HEALTH clinician or facility.
      </figcaption>
    </figure>
    <div>
      <p class="eyebrow">Prevention and knowledge</p>
      <h2 id="prevention-heading">Prevention comes first.</h2>
      <p class="lead">{{ copy.prevention }}</p>
      <ul class="chips" aria-label="Prevention topics">
        @for (chip of copy.preventionChips; track chip) {
          <li>{{ chip }}</li>
        }
      </ul>
    </div>
  </section>`,
  styleUrl: "./prevention-section.css",
})
export class PreventionSection {
  readonly copy = COPY;
  readonly assets = ASSETS;
}
