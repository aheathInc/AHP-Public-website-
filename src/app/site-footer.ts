import { Component } from "@angular/core";
import {
  ASSETS,
  AVAILABILITY,
  NAV,
  STAFF_LOGIN,
} from "./content/site-content";
@Component({
  selector: "site-footer",
  standalone: true,
  template: `<footer id="staff">
    <div class="container">
      <div class="footer-top">
        <div>
          <img
            [src]="assets + 'brand/horizontal_full_colour.svg'"
            alt="A-HEALTH"
            width="158"
            height="44"
          />
          <p>A platform by AFRONEOHEALTH</p>
        </div>
        <nav aria-label="Platform links">
          <h2>Platform</h2>
          <a href="#platform">Overview</a><a href="#p">For patients</a
          ><a href="#pr">For providers</a
          ><a href="#safety">Privacy and safety</a>
        </nav>
        <nav aria-label="Company links">
          <h2>Company</h2>
          <a href="#about">About</a><a href="#faq">FAQs</a><a [href]="staffLogin">Staff sign in</a>
        </nav>

      </div>
    </div>
    <div class="footer-bottom dark">
      <div class="container">
        <p>© {{ year }} AFRONEOHEALTH. {{ availability }}</p>
      </div>
    </div>
  </footer>`,
  styleUrl: "./site-footer.css",
})
export class SiteFooter {
  readonly assets = ASSETS;
  readonly nav = NAV;
  readonly staffLogin = STAFF_LOGIN;
  readonly availability = AVAILABILITY;
  readonly year = new Date().getFullYear();
}
