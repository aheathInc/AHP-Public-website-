import { Component, computed, input } from "@angular/core";
import { RouterLink } from "@angular/router";
import { Reveal } from "./reveal";
import { OfficeBand } from "./office-band";

const LINKS = [
  {
    path: "/platform",
    title: "The A-HEALTH platform",
    text: "How one connected journey of care works.",
  },
  {
    path: "/patients",
    title: "For patients and families",
    text: "Understand the care journey, from first question to follow-up.",
  },
  {
    path: "/providers",
    title: "For providers",
    text: "Hospitals, clinicians, laboratories and pharmacies.",
  },
  {
    path: "/safety",
    title: "Privacy and safety",
    text: "What A-HEALTH is, and what it is not.",
  },
  {
    path: "/about",
    title: "About AFRONEOHEALTH",
    text: "Our mission, vision and founder’s message.",
  },
  {
    path: "/faq",
    title: "Frequently asked questions",
    text: "Quick answers about the platform and this website.",
  },
  {
    path: "/contact",
    title: "Contact us",
    text: "Email the AFRONEOHEALTH team.",
  },
] as const;

/** "Keep exploring" band shown at the end of each page. */
@Component({
  selector: "next-steps",
  standalone: true,
  imports: [RouterLink, Reveal, OfficeBand],
  template: `<section class="next container section" aria-labelledby="next-heading">
    <h2 id="next-heading" reveal>Keep exploring</h2>
    <div class="grid">
      @for (link of links(); track link.path; let i = $index) {
        <a [routerLink]="link.path" reveal [revealDelay]="i * 80">
          <h3>{{ link.title }}</h3>
          <p>{{ link.text }}</p>
          <span class="arrow" aria-hidden="true">→</span>
        </a>
      }
    </div>
  </section>
  @if (current() !== "/contact") {
    <office-band />
  }`,
  styles: `
    h2 {
      margin-top: 0;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 16px;
    }
    a {
      position: relative;
      display: block;
      min-width: 0;
      overflow-wrap: anywhere;
      padding: 28px 28px 56px;
      background: white;
      border: 1px solid var(--line);
      border-radius: 8px;
      text-decoration: none;
      transition:
        transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
        box-shadow 0.35s ease,
        border-color 0.2s ease;
    }
    a:hover {
      transform: translateY(-4px);
      border-color: var(--teal);
      box-shadow: 0 18px 36px rgba(11, 38, 66, 0.1);
    }
    h3 {
      margin: 0 0 8px;
      font-size: 19px;
    }
    p {
      margin: 0;
      color: var(--ink-soft);
      font-size: 15px;
    }
    .arrow {
      position: absolute;
      left: 28px;
      bottom: 20px;
      color: var(--teal);
      font-weight: 700;
      transition: transform 0.3s ease;
    }
    a:hover .arrow {
      transform: translateX(6px);
    }
    @media (max-width: 899px) {
      .grid {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  `,
})
export class NextSteps {
  /** Path of the current page, left out of the list. */
  readonly current = input("");
  readonly links = computed(() =>
    LINKS.filter((l) => l.path !== this.current()).slice(0, 3),
  );
}
