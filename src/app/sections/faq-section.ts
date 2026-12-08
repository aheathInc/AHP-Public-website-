import { Component, signal } from "@angular/core";
import { FAQS } from "../content/site-content";
@Component({
  selector: "faq-section",
  standalone: true,
  template: `<section
    id="faq"
    class="container section faq"
    aria-labelledby="faq-heading"
  >
    <div>
      <p class="eyebrow">Resources</p>
      <h2 id="faq-heading">Frequently asked questions.</h2>
    </div>
    <div>
      @for (item of faqs; track item.q; let i = $index) {
        <article class="faq-item">
          <h3>
            <button
              type="button"
              [attr.aria-expanded]="isOpen(i)"
              [attr.aria-controls]="'faq-answer-' + i"
              (click)="toggle(i)"
            >
              <span>{{ item.q }}</span
              ><span class="symbol" aria-hidden="true">{{
                isOpen(i) ? "−" : "+"
              }}</span>
            </button>
          </h3>
          <div [id]="'faq-answer-' + i" [hidden]="!isOpen(i)">
            <p>{{ item.a }}</p>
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
