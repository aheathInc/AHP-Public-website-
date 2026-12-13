import { Component } from "@angular/core";
import { COPY, ASSETS } from "../content/site-content";
import { Reveal } from "../reveal";
import { Parallax } from "../parallax";
@Component({
  selector: "prevention-section",
  standalone: true,
  imports: [Reveal, Parallax],
  template: `<section
    class="container section two-col"
    aria-labelledby="prevention-heading"
  >
    <figure reveal parallax [parallax]="0.05">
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
    </figure>
    <div reveal [revealDelay]="120">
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
