import { Component } from "@angular/core";
import { COPY, MISSION, VISION } from "../content/site-content";
@Component({
  selector: "about-section",
  standalone: true,
  template: `<section
    id="about"
    class="about section"
    aria-labelledby="about-heading"
  >
    <div class="container">
      <div class="about-intro">
        <div>
          <p class="eyebrow">About AFRONEOHEALTH</p>
          <h2 id="about-heading">The company behind A-HEALTH.</h2>
        </div>
        <p class="lead">{{ copy.company }}</p>
      </div>
      <div class="mission-vision">
        <article class="mission">
          <h3 class="eyebrow">Our mission</h3>
          <p data-content="mission">{{ mission }}</p>
        </article>
        <article class="vision">
          <h3 class="eyebrow">Our vision</h3>
          <p data-content="vision">{{ vision }}</p>
        </article>
      </div>
    </div>
  </section>`,
  styleUrl: "./about-section.css",
})
export class AboutSection {
  readonly copy = COPY;
  readonly mission = MISSION;
  readonly vision = VISION;
}
