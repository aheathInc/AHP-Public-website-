import { Component, inject, signal } from "@angular/core";
import { DomSanitizer } from "@angular/platform-browser";
import { CONTACT_DETAILS, CONTACT_EMAIL, MAP_LINKS } from "./content/site-content";
import { Reveal } from "./reveal";

/**
 * "Visit us" section: office map on one side, working hours on the other.
 * The Google map is a third-party embed, so it loads only after the visitor
 * asks for it; until then a lightweight illustrated preview is shown.
 */
@Component({
  selector: "office-band",
  standalone: true,
  imports: [Reveal],
  template: `@if (details.location || details.hours) {
    <section class="container visit" aria-labelledby="visit-heading">
      <div class="map" reveal>
        @if (showMap()) {
          <iframe
            [src]="embed"
            [title]="'Map of ' + details.location"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            allowfullscreen
          ></iframe>
        } @else {
          <div class="preview" aria-hidden="true">
            <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice">
              <rect width="400" height="260" fill="#e7efe9" />
              <path d="M0 70 C80 60 140 110 220 96 S360 40 400 52" fill="none" stroke="#fff" stroke-width="10" />
              <path d="M30 260 C60 190 120 170 170 130 S250 40 270 0" fill="none" stroke="#fff" stroke-width="12" />
              <path d="M0 190 C110 200 220 160 400 210" fill="none" stroke="#fff" stroke-width="8" />
              <path d="M300 260 C300 200 330 150 400 130" fill="none" stroke="#fff" stroke-width="6" />
              <ellipse cx="330" cy="90" rx="38" ry="22" fill="#cfe3d6" />
              <ellipse cx="80" cy="120" rx="30" ry="18" fill="#cfe3d6" />
            </svg>
            <span class="pin"></span>
          </div>
          <div class="cta">
            <p class="place">{{ details.location }}</p>
            <button type="button" (click)="showMap.set(true)">
              Show interactive map
            </button>
            <p class="note">Loads Google Maps</p>
          </div>
        }
      </div>
      <div class="info" reveal [revealDelay]="100">
        <p class="eyebrow">Visit us</p>
        <h2 id="visit-heading">Our office</h2>
        <dl>
          @if (details.location) {
            <div>
              <dt>Location</dt>
              <dd>{{ details.location }}</dd>
            </div>
          }
          @if (details.hours) {
            <div>
              <dt>Working hours</dt>
              <dd>{{ details.hours }}</dd>
            </div>
          }
        </dl>
        <div class="actions">
          <a class="reach" [href]="'mailto:' + email">Reach us<span aria-hidden="true"> →</span></a>
          <a class="directions" [href]="directions" target="_blank" rel="noopener noreferrer"
            >Get directions<span class="sr-only"> (opens Google Maps in a new tab)</span></a
          >
        </div>
      </div>
    </section>
  }`,
  styles: `
    .visit {
      display: grid;
      grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
      gap: 24px;
      align-items: stretch;
      padding-bottom: clamp(48px, 6vw, 88px);
    }
    .map {
      position: relative;
      min-height: 300px;
      overflow: hidden;
      border-radius: 16px;
      border: 1px solid var(--line);
      background: #e7efe9;
    }
    .map iframe,
    .preview,
    .preview svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      border: 0;
    }
    .pin {
      position: absolute;
      left: 50%;
      top: 38%;
      width: 34px;
      height: 34px;
      margin: -34px 0 0 -17px;
      border-radius: 50% 50% 50% 0;
      background: var(--teal);
      transform: rotate(-45deg);
      box-shadow: 0 8px 18px rgba(11, 38, 66, 0.3);
    }
    .pin::after {
      content: "";
      position: absolute;
      inset: 11px;
      border-radius: 50%;
      background: #fff;
    }
    .cta {
      position: absolute;
      left: 50%;
      bottom: 24px;
      transform: translateX(-50%);
      display: grid;
      justify-items: center;
      gap: 8px;
      width: max-content;
      max-width: calc(100% - 32px);
      padding: 16px 22px;
      border-radius: 14px;
      background: rgba(255, 255, 255, 0.94);
      box-shadow: 0 14px 34px -18px rgba(11, 38, 66, 0.45);
      text-align: center;
    }
    .place {
      margin: 0;
      font-weight: 700;
      color: var(--navy);
    }
    button {
      min-height: 44px;
      padding: 0 20px;
      border: 0;
      border-radius: 999px;
      background: var(--navy);
      color: #fff;
      font: inherit;
      font-weight: 700;
      cursor: pointer;
      transition: background 0.2s ease;
    }
    button:hover {
      background: var(--teal);
    }
    button:focus-visible,
    .reach:focus-visible,
    .directions:focus-visible {
      outline: 3px solid var(--teal);
      outline-offset: 3px;
    }
    .note {
      margin: 0;
      font-size: 12px;
      color: var(--ink-soft);
    }
    .info {
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding: clamp(24px, 3vw, 40px);
      border-radius: 16px;
      background: var(--navy);
      color: #fff;
    }
    .info .eyebrow {
      margin: 0 0 6px;
      color: #7de3d6;
    }
    .info h2 {
      margin: 0 0 20px;
      color: #fff;
      font-size: clamp(24px, 2.6vw, 32px);
    }
    dl {
      display: grid;
      gap: 18px;
      margin: 0 0 26px;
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
      font-size: 19px;
      font-weight: 700;
      overflow-wrap: anywhere;
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }
    .reach,
    .directions {
      display: inline-flex;
      align-items: center;
      min-height: 46px;
      padding: 0 22px;
      border-radius: 999px;
      background: #fff;
      color: var(--navy);
      font-weight: 700;
      text-decoration: none;
      transition: transform 0.2s ease;
    }
    .reach:hover,
    .directions:hover {
      transform: translateY(-2px);
    }
    .directions {
      background: transparent;
      color: #fff;
      border: 1px solid rgba(255, 255, 255, 0.5);
    }
    @media (max-width: 820px) {
      .visit {
        grid-template-columns: minmax(0, 1fr);
      }
      .map {
        min-height: 340px;
      }
      .pin {
        top: 30%;
      }
    }
  `,
})
export class OfficeBand {
  readonly details = CONTACT_DETAILS;
  readonly directions = MAP_LINKS.directions;
  readonly email = CONTACT_EMAIL;
  readonly embed = inject(DomSanitizer).bypassSecurityTrustResourceUrl(MAP_LINKS.embed);
  readonly showMap = signal(false);
}
