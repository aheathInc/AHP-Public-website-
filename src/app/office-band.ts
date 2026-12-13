import { Component } from "@angular/core";
import { CONTACT_DETAILS } from "./content/site-content";
import { Reveal } from "./reveal";

/** Office location and hours, shown at the end of pages. Hidden while both are empty. */
@Component({
  selector: "office-band",
  standalone: true,
  imports: [Reveal],
  template: `@if (details.location || details.hours) {
    <section class="container office" aria-label="Office details" reveal>
      <dl>
        @if (details.location) {
          <div>
            <dt>Office</dt>
            <dd>{{ details.location }}</dd>
          </div>
        }
        @if (details.hours) {
          <div>
            <dt>Hours</dt>
            <dd>{{ details.hours }}</dd>
          </div>
        }
      </dl>
    </section>
  }`,
  styles: `
    .office {
      padding-bottom: clamp(48px, 6vw, 80px);
    }
    dl {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
      gap: 16px;
      margin: 0;
      padding: 24px 28px;
      border-radius: 12px;
      background: var(--navy);
      color: #fff;
    }
    dt {
      margin-bottom: 4px;
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #7de3d6;
    }
    dd {
      margin: 0;
      font-size: 18px;
      font-weight: 700;
      overflow-wrap: anywhere;
    }
  `,
})
export class OfficeBand {
  readonly details = CONTACT_DETAILS;
}
