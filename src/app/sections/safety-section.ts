import { Component, input } from "@angular/core";
import { SAFETY } from "../content/site-content";
import { Reveal } from "../reveal";
@Component({
  selector: "safety-section",
  standalone: true,
  imports: [Reveal],
  template: `<section
    id="safety"
    class="container section"
    aria-labelledby="safety-heading"
  >
    @if (intro()) {
      <p class="eyebrow" reveal>Privacy and safety</p>
      <h2 id="safety-heading" reveal [revealDelay]="60">
        Clear about what A-HEALTH is, and what it is not.
      </h2>
    } @else {
      <h2 id="safety-heading" class="sr-only">What to know</h2>
    }
    <div class="safety-grid">
      @for (item of items; track item.title; let i = $index) {
        <article reveal [revealDelay]="i * 70">
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </article>
      }
    </div>
  </section>`,
  styles: [
    `
      h2 {
        max-width: 800px;
      }
      .safety-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        border-top: 1px solid var(--line);
        border-left: 1px solid var(--line);
        margin-top: 44px;
      }
      article {
        padding: 28px 26px;
        background: white;
        border-right: 1px solid var(--line);
        border-bottom: 1px solid var(--line);
      }
      h3 {
        font-size: 18px;
        margin: 0 0 8px;
      }
      article p {
        color: var(--ink-soft);
        font-size: 15px;
        margin: 0;
      }
      @media (max-width: 899px) {
        .safety-grid {
          grid-template-columns: 1fr 1fr;
        }
      }
      @media (max-width: 599px) {
        .safety-grid {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class SafetySection {
  readonly intro = input(true);
  readonly items = SAFETY;
}
