import { Component } from "@angular/core";
import { STEPS } from "../content/site-content";
import { Reveal } from "../reveal";
@Component({
  selector: "how-it-works",
  standalone: true,
  imports: [Reveal],
  template: `<section
    id="how"
    class="container section"
    aria-labelledby="how-heading"
  >
    <div class="heading" reveal>
      <p class="eyebrow">How it works</p>
      <h2 id="how-heading">Care made clear, step by step.</h2>
    </div>
    <ol>
      @for (step of steps; track step.number; let i = $index) {
        <li reveal [revealDelay]="i * 90">
          <span aria-hidden="true">{{ step.number }}</span>
          <h3>{{ step.title }}</h3>
          <p>{{ step.text }}</p>
        </li>
      }
    </ol>
  </section>`,
  styleUrl: "./how-it-works.css",
})
export class HowItWorks {
  readonly steps = STEPS;
}
