import { Component, signal } from "@angular/core";
import { ASSETS } from "../content/site-content";
import { FOUNDER } from "../content/founder";
@Component({
  selector: "founder-statement",
  standalone: true,
  template: `<section
    class="container section founder"
    aria-labelledby="founder-heading"
  >
    <img
      class="founder-photo"
      [src]="assets + founder.photo"
      [alt]="founder.name"
      width="976"
      height="1084"
      loading="lazy"
      decoding="async"
    />
    <div>
      <p class="eyebrow">Founder’s message</p>
      <h2 id="founder-heading">Welcome to A-HEALTH.</h2>
      <h3>{{ founder.name }}</h3>
      <p class="founder-title">{{ founder.title }}</p>
      <p>{{ founder.originalText[1] }}</p>
      <p>{{ founder.originalText[2] }}</p>
      <button
        class="disclosure"
        type="button"
        [attr.aria-expanded]="expanded()"
        aria-controls="founder-full-statement"
        (click)="expanded.set(!expanded())"
      >
        {{ expanded() ? "Close the full statement" : "Read the full statement"
        }}<span aria-hidden="true">{{ expanded() ? "−" : "+" }}</span>
      </button>
      <div id="founder-full-statement" [hidden]="!expanded()">
        @for (paragraph of fullStatement; track $index) {
          <p>{{ paragraph }}</p>
        }
      </div>
    </div>
  </section>`,
  styleUrl: "./founder-statement.css",
})
export class FounderStatement {
  readonly founder = FOUNDER;
  readonly assets = ASSETS;
  readonly fullStatement = FOUNDER.originalText.slice(5, -2);
  readonly expanded = signal(false);
}
