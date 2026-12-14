import { Component, input, signal } from "@angular/core";
import { FAQS } from "../content/site-content";
import { RouterLink } from "@angular/router";
import { Reveal } from "../reveal";
@Component({
  selector: "faq-section",
  standalone: true,
  imports: [Reveal, RouterLink],
  template: `<section
    id="faq"
    class="container section faq"
    aria-labelledby="faq-heading"
  >
    <div reveal>
      @if (intro()) {
        <p class="eyebrow">Resources</p>
        <h2 id="faq-heading">Frequently asked questions.</h2>
      } @else {
        <h2 id="faq-heading" class="faq-side">Common questions</h2>
        <p class="faq-side-text">
          Still unsure? Read about
          <a routerLink="/safety">privacy and safety</a>.
        </p>
      }
    </div>
    <div>
      @for (item of faqs; track item.q; let i = $index) {
        <article class="faq-item" reveal [revealDelay]="i * 50">
          <h3>
            <button
              type="button"
              [attr.aria-expanded]="isOpen(i)"
              [attr.aria-controls]="'faq-answer-' + i"
              (click)="toggle(i)"
            >
              <span>{{ item.q }}</span
              ><span class="symbol" [class.open]="isOpen(i)" aria-hidden="true"
                >+</span
              >
            </button>
          </h3>
          <div
            [id]="'faq-answer-' + i"
            class="answer"
            [class.open]="isOpen(i)"
          >
            <div><p>{{ item.a }}</p></div>
          </div>
        </article>
      }
      <p class="emergency-note" [hidden]="isOpen(5)">{{ faqs[5].a }}</p>
    </div>
  </section>`,
  styleUrl: "./faq-section.css",
})
export class FaqSection {
  readonly faqs = FAQS;
  readonly intro = input(true);
  readonly expanded = signal<ReadonlySet<number>>(new Set([0]));
  isOpen(i: number) {
    return this.expanded().has(i);
  }
  toggle(i: number) {
    this.expanded.update((current) => {
      const next = new Set(current);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  }
}
