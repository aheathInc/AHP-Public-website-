import { Component, input } from "@angular/core";
import { RouterLink } from "@angular/router";
import type { PageInfo } from "./content/site-content";
import { Reveal } from "./reveal";

/** Dark title band used at the top of every page except the home page. */
@Component({
  selector: "page-hero",
  standalone: true,
  imports: [RouterLink, Reveal],
  template: `<section class="page-hero dark" aria-labelledby="page-heading">
    <div class="glow" aria-hidden="true"></div>
    <div class="container inner">
      <nav class="crumbs" aria-label="Breadcrumb" reveal>
        <ol>
          <li><a routerLink="/">Home</a></li>
          <li aria-current="page">{{ page().label }}</li>
        </ol>
      </nav>
      <p class="eyebrow" reveal [revealDelay]="60">{{ page().eyebrow }}</p>
      <h1 id="page-heading" reveal [revealDelay]="120">
        {{ page().heading }}
      </h1>
      @if (page().lead) {
        <p class="page-lead" reveal [revealDelay]="180">{{ page().lead }}</p>
      }
    </div>
  </section>`,
  styles: `
    .page-hero {
      position: relative;
      overflow: hidden;
      padding: clamp(56px, 7vw, 96px) 0 clamp(64px, 8vw, 112px);
    }
    .glow {
      position: absolute;
      inset: -40% -10% auto auto;
      width: min(720px, 80vw);
      aspect-ratio: 1;
      border-radius: 50%;
      background: radial-gradient(
        circle,
        rgba(45, 212, 191, 0.22),
        rgba(45, 212, 191, 0) 65%
      );
      pointer-events: none;
      animation: drift 14s ease-in-out infinite alternate;
    }
    @keyframes drift {
      to {
        transform: translate3d(-8%, 10%, 0) scale(1.08);
      }
    }
    .inner {
      position: relative;
    }
    .crumbs ol {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      list-style: none;
      margin: 0 0 28px;
      padding: 0;
      font-size: 14px;
      color: var(--on-dark);
    }
    .crumbs li + li::before {
      content: "/";
      margin-right: 8px;
      opacity: 0.6;
    }
    .crumbs a {
      display: inline-flex;
      align-items: center;
      min-height: 24px;
      color: white;
    }
    h1 {
      max-width: 880px;
      margin: 0 0 24px;
      font-size: clamp(38px, 5.2vw, 68px);
      line-height: 1.04;
      letter-spacing: -0.035em;
      font-weight: 800;
      text-wrap: balance;
    }
    .page-lead {
      max-width: 720px;
      margin: 0;
      color: var(--on-dark);
      font-size: clamp(18px, 1.6vw, 20px);
      line-height: 1.65;
    }
  `,
})
export class PageHero {
  readonly page = input.required<PageInfo>();
}
