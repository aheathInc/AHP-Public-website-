import {
  Component,
  ElementRef,
  ViewChild,
  signal,
  afterNextRender,
  DestroyRef,
  inject,
} from "@angular/core";
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from "@angular/router";
import { filter } from "rxjs";
import { ASSETS, NAV, STAFF_LOGIN } from "./content/site-content";

@Component({
  selector: "site-header",
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `<div class="utility dark" role="region" aria-label="Site utilities">
      <div class="container utility-inner">
        <span>A platform by AFRONEOHEALTH</span>
        <div class="utility-links">
          <a routerLink="/faq">FAQs</a><a [href]="staffLogin">Staff sign in</a>
        </div>
      </div>
    </div>
    <header class="floating-header" [class.scrolled]="scrolled()">
      <div class="scroll-progress" [style.transform]="'scaleX(' + progress() + ')'"></div>
      <div class="container header-inner">
        <a class="brand" routerLink="/" aria-label="A-HEALTH homepage"
          ><strong>A-HEALTH</strong
          ><span
            >An integrated digital healthcare platform by AFRONEOHEALTH</span
          ></a
        >
        <nav class="desktop-nav" aria-label="Main navigation">
          @for (item of nav; track item.label) {
            <a
              [routerLink]="item.href"
              [fragment]="item.fragment"
              [routerLinkActive]="item.fragment ? '' : 'active'"
              [ariaCurrentWhenActive]="item.fragment ? undefined : 'page'"
              >{{ item.label }}</a
            >
          }
          <a class="start-link" routerLink="/" fragment="start">Start here</a>
        </nav>
        <button
          #trigger
          class="menu-trigger"
          type="button"
          aria-controls="mobile-navigation"
          [attr.aria-expanded]="open()"
          (click)="showMenu()"
          aria-label="Open navigation"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>
    </header>
    <dialog
      #dialog
      id="mobile-navigation"
      aria-labelledby="menu-title"
      (close)="afterClose()"
      (cancel)="closeMenu()"
      (keydown)="trapFocus($event)"
    >
      <div class="menu-heading">
        <h2 id="menu-title">Navigation</h2>
        <button
          type="button"
          (click)="closeMenu()"
          aria-label="Close navigation"
          autofocus
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <path d="m6 6 12 12M6 18 18 6" />
          </svg>
        </button>
      </div>
      <nav aria-label="Mobile navigation">
        <a
          routerLink="/"
          routerLinkActive="active"
          [routerLinkActiveOptions]="{ exact: true }"
          ariaCurrentWhenActive="page"
          (click)="closeMenu()"
          >Home</a
        >
        @for (item of nav; track item.label) {
          <a
            [routerLink]="item.href"
            [fragment]="item.fragment"
            [routerLinkActive]="item.fragment ? '' : 'active'"
            [ariaCurrentWhenActive]="item.fragment ? undefined : 'page'"
            (click)="closeMenu()"
            >{{ item.label }}</a
          >
        }
        <a class="staff-link" [href]="staffLogin" (click)="closeMenu()"
          >Staff sign in</a
        >
      </nav>
    </dialog>`,
  styleUrl: "./site-header.css",
})
export class SiteHeader {
  readonly nav = NAV;
  readonly staffLogin = STAFF_LOGIN;
  readonly assets = ASSETS;
  readonly open = signal(false);
  readonly scrolled = signal(false);
  readonly progress = signal(0);
  @ViewChild("dialog") private dialog!: ElementRef<HTMLDialogElement>;
  @ViewChild("trigger") private trigger!: ElementRef<HTMLButtonElement>;
  private previousOverflow = "";
  private destroy = inject(DestroyRef);
  private router = inject(Router);
  private measure?: () => void;
  constructor() {
    afterNextRender(() => {
      const media = matchMedia("(min-width: 900px)");
      const resize = () => {
        if (media.matches) this.closeMenu();
      };
      media.addEventListener("change", resize);
      const nav = this.router.events
        .pipe(filter((e) => e instanceof NavigationEnd))
        .subscribe(() => {
          this.closeMenu();
          requestAnimationFrame(() => this.measure?.());
        });
      this.destroy.onDestroy(() => nav.unsubscribe());
      this.destroy.onDestroy(() => {
        media.removeEventListener("change", resize);
        if (this.open()) document.body.style.overflow = this.previousOverflow;
      });
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const onScroll = () => {
        this.scrolled.set(window.scrollY > 8);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        this.progress.set(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
      };
      onScroll();
      this.measure = onScroll;
      window.addEventListener("scroll", onScroll, { passive: true });
      this.destroy.onDestroy(() =>
        window.removeEventListener("scroll", onScroll),
      );
    });
  }
  showMenu() {
    this.previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    this.open.set(true);
    this.dialog.nativeElement.showModal();
  }
  closeMenu() {
    if (this.dialog.nativeElement.open) this.dialog.nativeElement.close();
  }
  afterClose() {
    if (!this.open()) return;
    this.open.set(false);
    document.body.style.overflow = this.previousOverflow;
    this.trigger.nativeElement.focus({ preventScroll: true });
  }
  trapFocus(event: KeyboardEvent) {
    if (event.key !== "Tab") return;
    const targets = Array.from(
      this.dialog.nativeElement.querySelectorAll<HTMLElement>("button,a[href]"),
    );
    const first = targets[0],
      last = targets.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
}
