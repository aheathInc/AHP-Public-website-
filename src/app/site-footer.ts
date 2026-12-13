
import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";
import {
  APP_LINKS,
  ASSETS,
  CONTACT_DETAILS,
  CONTACT_EMAIL,
  SOCIAL_LINKS,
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
            <ul class="social-links" aria-label="AFRONEOHEALTH on social media">
              @for (s of social; track s.label) {
                <li>
                  @if (s.href) {
                    <a [href]="s.href" target="_blank" rel="noopener noreferrer">
                      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path [attr.d]="s.icon" /></svg>
                      <span class="sr-only">{{ s.label }} (opens in a new tab)</span>
                    </a>
                  } @else {
                    <span class="soon" [title]="s.label + ': coming soon'">
                      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path [attr.d]="s.icon" /></svg>
                      <span class="sr-only">{{ s.label }}, coming soon</span>
                    </span>
                  }
                </li>
              }
            </ul>
          </div>

          <nav aria-label="Quick links">
            <h2>Quick links</h2>
            <a routerLink="/">Home</a>
            <a routerLink="/platform">Platform</a>
            <a routerLink="/patients">For patients</a>
            <a routerLink="/providers">For providers</a>
            <a routerLink="/news">News</a>
          </nav>

          <nav aria-label="Company links">
            <h2>Company</h2>
            <a routerLink="/about">About us</a>
            <a routerLink="/contact">Contact</a>
            <a routerLink="/faq">FAQs</a>
            <a routerLink="/safety">Privacy &amp; safety</a>
            <a [href]="staffLogin">Staff sign in</a>
          </nav>

          <div class="footer-contact">
            <h2>Get in touch</h2>
            <p>Have questions or need assistance? Our team is here to help.</p>
            <a class="reach-us" [href]="'mailto:' + email"
              >Reach us<span aria-hidden="true"> →</span></a
            >
            <p class="email">{{ email }}</p>
            @if (details.location || details.hours) {
              <dl class="office">
                @if (details.location) {
                  <div><dt>Office</dt><dd>{{ details.location }}</dd></div>
                }
                @if (details.hours) {
                  <div><dt>Hours</dt><dd>{{ details.hours }}</dd></div>
                }
              </dl>
            }
            <div class="app-badges">
              @for (a of apps; track a.store) {
                @if (a.href) {
                  <a class="app-badge" [href]="a.href" target="_blank" rel="noopener noreferrer">
                    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path [attr.d]="a.icon" /></svg>
                    <span><small>{{ a.label }}</small>{{ a.store }}</span>
                    <span class="sr-only">(opens in a new tab)</span>
                  </a>
                } @else {
                  <span class="app-badge soon" [title]="a.store + ': coming soon'">
                    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path [attr.d]="a.icon" /></svg>
                    <span><small>Coming soon to</small>{{ a.store }}</span>
                  </span>
                }
              }
            </div>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <div class="container footer-bottom-inner">
          <p>© {{ year }} AFRONEOHEALTH. All rights reserved.</p>
          <nav class="footer-bottom-links" aria-label="Legal links">
            <a routerLink="/privacy">Privacy Policy</a>
            <a routerLink="/terms">Terms of Use</a>
            <a routerLink="/contact">Contact</a>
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
  readonly details = CONTACT_DETAILS;
  readonly year = new Date().getFullYear();
  /** Entries without a URL yet render as "coming soon" instead of links. */
  readonly social = SOCIAL_LINKS;
  readonly apps = APP_LINKS;
}
