
import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";
import {
  ASSETS,
  CONTACT_EMAIL,
  STAFF_LOGIN,
} from "./content/site-content";

@Component({
  selector: "site-footer",
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer id="staff" class="site-footer">

      <div class="container">
        <div class="footer-top">

          <!-- Brand -->
          <div class="footer-brand">
            <img
              [src]="assets + 'brand/horizontal_full_colour.svg'"
              alt="A-HEALTH"
              width="170"
              height="48"
            />

            <p>
              Connecting patients and healthcare providers through
              accessible, secure and reliable digital healthcare.
            </p>


          </div>

          <!-- Platform -->
          <nav aria-label="Platform links">
            <h2>Platform</h2>
            <a routerLink="/" fragment="platform">Overview</a>
            <a routerLink="/patients">For patients</a>
            <a routerLink="/providers">For providers</a>
            <a routerLink="/safety">Privacy &amp; safety</a>
          </nav>

          <!-- Company -->
          <nav aria-label="Company links">
            <h2>Company</h2>
            <a routerLink="/about">About us</a>
            <a routerLink="/faq">FAQs</a>
            <a [href]="staffLogin">Staff sign in</a>
          </nav>

          <!-- Contact -->
          <div class="footer-contact">
            <h2>Get in touch</h2>

            <p>
              Have questions or need assistance?
              Our team is here to help.
            </p>

            <a class="reach-us" [href]="'mailto:' + email"
              >Reach us<span aria-hidden="true"> →</span></a
            >
            <p class="email">{{ email }}</p>
          </div>



        </div>
      </div>

      <!-- Bottom bar -->
      <div class="footer-bottom">
        <div class="container footer-bottom-inner">

          <p>
            © {{ year }} AFRONEOHEALTH.
          </p>

          <nav
            class="footer-bottom-links"
            aria-label="Legal links"
          >
            <a routerLink="/safety">Privacy and safety</a>


          </nav>

        </div>
      </div>

    </footer>
  `,
  styleUrl: "./site-footer.css",
})
export class SiteFooter {
  readonly assets = ASSETS;
  readonly staffLogin = STAFF_LOGIN;
  readonly email = CONTACT_EMAIL;
  readonly year = new Date().getFullYear();
}
