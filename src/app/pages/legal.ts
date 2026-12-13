import { Component, computed, input } from "@angular/core";
import { RouterLink } from "@angular/router";
import { CONTACT_EMAIL, LEGAL_UPDATED, PAGES } from "../content/site-content";
import { PRIVACY, TERMS, type LegalSection } from "../content/legal";
import { PageHero } from "../page-hero";

/** Splits text on the "mailto" marker so the email can be rendered as a link. */
const parts = (text: string) => text.split("mailto");

@Component({
  selector: "legal-body",
  standalone: true,
  imports: [RouterLink],
  template: `<article class="container section legal">
    <p class="updated">Last updated {{ updated }}</p>
    <nav class="toc" aria-label="On this page">
      <h2>On this page</h2>
      <ol>
        @for (s of sections(); track s.heading; let i = $index) {
          <li><a [href]="'/' + kind() + '#' + id(i)" (click)="jump($event, i)">{{ s.heading }}</a></li>
        }
      </ol>
    </nav>
    <div class="body">
      @for (s of sections(); track s.heading; let i = $index) {
        <section [attr.aria-labelledby]="id(i)">
          <h2 [id]="id(i)" tabindex="-1">{{ s.heading }}</h2>
          @for (p of s.paragraphs ?? []; track $index) {
            <p>@for (bit of split(p); track $index; let last = $last) {{{ bit }}@if (!last) {<a [href]="'mailto:' + email">{{ email }}</a>}}</p>
          }
          @if (s.list) {
            <ul>
              @for (item of s.list; track item) { <li>{{ item }}</li> }
            </ul>
          }
        </section>
      }
      <p class="see-also">
        See also our
        @if (kind() === "privacy") { <a routerLink="/terms">Terms of Use</a> }
        @else { <a routerLink="/privacy">Privacy Policy</a> }
        and <a routerLink="/safety">Privacy and safety</a> page.
      </p>
    </div>
  </article>`,
  styles: `
    .legal {
      display: grid;
      grid-template-columns: minmax(0, 260px) minmax(0, 720px);
      gap: 28px clamp(32px, 6vw, 88px);
      align-items: start;
    }
    .updated {
      grid-column: 1 / -1;
      margin: 0;
      color: var(--ink-soft);
      font-size: 14px;
    }
    .toc {
      position: sticky;
      top: 100px;
    }
    .toc h2 {
      margin: 0 0 12px;
      font-size: 13px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--ink-soft);
    }
    .toc ol {
      margin: 0;
      padding: 0 0 0 18px;
      display: grid;
      gap: 8px;
      font-size: 14px;
    }
    .toc a {
      color: var(--navy);
      text-decoration: none;
    }
    .toc a:hover {
      color: var(--teal);
      text-decoration: underline;
    }
    .body section + section {
      margin-top: 36px;
    }
    .body h2 {
      margin: 0 0 12px;
      font-size: clamp(20px, 2.2vw, 24px);
      scroll-margin-top: 100px;
    }
    .body h2:focus {
      outline: none;
    }
    .body p,
    .body li {
      color: var(--ink-soft);
      line-height: 1.75;
      overflow-wrap: anywhere;
    }
    .body ul {
      padding-left: 20px;
    }
    .see-also {
      margin-top: 48px;
      padding-top: 24px;
      border-top: 1px solid rgba(11, 38, 66, 0.12);
    }
    @media (max-width: 820px) {
      .legal {
        grid-template-columns: minmax(0, 1fr);
      }
      .toc {
        position: static;
      }
    }
  `,
})
export class LegalBody {
  readonly kind = input<"privacy" | "terms">("privacy");
  readonly sections = computed<readonly LegalSection[]>(() =>
    this.kind() === "privacy" ? PRIVACY : TERMS,
  );
  readonly updated = LEGAL_UPDATED;
  readonly email = CONTACT_EMAIL;
  readonly split = parts;
  id(i: number) {
    return `${this.kind()}-${i + 1}`;
  }
  /** Scroll to a section without changing the route's URL handling. */
  jump(event: Event, i: number) {
    const target = document.getElementById(this.id(i));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
    target.focus({ preventScroll: true });
  }
}

@Component({
  selector: "privacy-page",
  standalone: true,
  imports: [PageHero, LegalBody],
  template: `<page-hero [page]="page" /><legal-body kind="privacy" />`,
})
export class PrivacyPage {
  readonly page = PAGES.privacy;
}

@Component({
  selector: "terms-page",
  standalone: true,
  imports: [PageHero, LegalBody],
  template: `<page-hero [page]="page" /><legal-body kind="terms" />`,
})
export class TermsPage {
  readonly page = PAGES.terms;
}
