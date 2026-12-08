import { Component } from "@angular/core";
import { PLACEHOLDERS } from "../content/site-content";
@Component({
  selector: "contact-section",
  standalone: true,
  template: `<section
    id="contact"
    class="container section"
    aria-labelledby="contact-heading"
  >
    <div class="contact">
      <div>
        <p class="eyebrow">Contact and partnerships</p>
        <h2 id="contact-heading">Interested in working with us?</h2>
      </div>
      <p class="placeholder">{{ placeholders.contact }}</p>
    </div>
  </section>`,
  styleUrl: "./contact-section.css",
})
export class ContactSection {
  readonly placeholders = PLACEHOLDERS;
}
