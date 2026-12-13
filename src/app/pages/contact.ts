import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";
import {
  CONTACT_DETAILS,
  CONTACT_EMAIL,
  PAGES,
} from "../content/site-content";
import { PageHero } from "../page-hero";
import { NextSteps } from "../next-steps";
import { Reveal } from "../reveal";

@Component({
  selector: "contact-page",
  standalone: true,
  imports: [PageHero, NextSteps, Reveal, RouterLink],
  template: `<page-hero [page]="page" />
    <section class="container section contact" aria-labelledby="contact-heading">
      <h2 id="contact-heading" class="sr-only">Contact details</h2>
      <div class="cards">
        <article class="card primary" reveal>
          <h3>Email</h3>
          <p>For general questions, partnerships and media enquiries.</p>
          <a class="button" [href]="'mailto:' + email">Reach us<span aria-hidden="true"> →</span></a>
          <p class="value">{{ email }}</p>
        </article>
        @if (details.location) {
          <article class="card" reveal [revealDelay]="80">
            <h3>Location</h3>
            <p class="value">{{ details.location }}</p>
          </article>
        }
        @if (details.hours) {
          <article class="card" reveal [revealDelay]="160">
            <h3>Office hours</h3>
            <p class="value">{{ details.hours }}</p>
          </article>
        }
      </div>
      <aside class="notice" reveal aria-label="Important">
        <h3>Medical emergencies</h3>
        <p>
          Do not use email for urgent medical help. Contact your local emergency
          services or go to the nearest health facility. Please don’t send medical
          details by email.
        </p>
      </aside>
      <p class="more" reveal>
        Looking for quick answers? Read the
        <a routerLink="/faq">frequently asked questions</a>. Staff can sign in
        from the link in the footer.
      </p>
    </section>
    <next-steps current="/contact" />`,
  styles: `
    .cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
      gap: 20px;
    }
    .card {
      padding: 28px;
      border-radius: 20px;
      background: #fff;
      border: 1px solid rgba(11, 38, 66, 0.1);
      box-shadow: 0 18px 40px -28px rgba(11, 38, 66, 0.35);
    }
    .card.primary {
      background: var(--navy);
      color: #fff;
      border-color: transparent;
    }
    .card h3 {
      margin: 0 0 8px;
      font-size: 20px;
    }
    .card p {
      margin: 0 0 18px;
      color: var(--ink-soft);
      line-height: 1.7;
    }
    .card.primary h3,
    .card.primary p {
      color: #fff;
    }
    .card .value {
      margin: 14px 0 0;
      font-weight: 700;
      color: var(--navy);
      overflow-wrap: anywhere;
    }
    .card.primary .value {
      color: #fff;
    }
    .button {
      display: inline-flex;
      align-items: center;
      min-height: 46px;
      padding: 0 22px;
      border-radius: 999px;
      background: #fff;
      color: var(--navy);
      font-weight: 700;
      text-decoration: none;
      transition: transform 0.2s ease;
    }
    .button:hover {
      transform: translateY(-2px);
    }
    .button:focus-visible {
      outline: 3px solid #7de3d6;
      outline-offset: 3px;
    }
    .notice {
      margin-top: 32px;
      padding: 22px 26px;
      border-left: 4px solid var(--teal);
      border-radius: 12px;
      background: rgba(11, 38, 66, 0.04);
    }
    .notice h3 {
      margin: 0 0 6px;
      font-size: 17px;
    }
    .notice p {
      margin: 0;
      color: var(--ink-soft);
      line-height: 1.7;
    }
    .more {
      margin-top: 28px;
      color: var(--ink-soft);
    }
  `,
})
export class ContactPage {
  readonly page = PAGES.contact;
  readonly email = CONTACT_EMAIL;
  readonly details = CONTACT_DETAILS;
}
