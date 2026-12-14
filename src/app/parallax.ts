import {
  Directive,
  ElementRef,
  OnDestroy,
  afterNextRender,
  inject,
  input,
  numberAttribute,
} from "@angular/core";

@Directive({
  selector: "[parallax]",
  host: {"[style.will-change]": "'transform'"},
})
export class Parallax implements OnDestroy {
  readonly parallax = input(0.08, { transform: numberAttribute });
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private cleanup?: () => void;

  constructor() {
    afterNextRender(() => this.initialize());
  }

  private initialize() {
    const el = this.host.nativeElement;
    if (
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    )
      return;
    let raf = 0;
    let visible = false;
    const update = () => {
      raf = 0;
      if (!visible) return;
      const box = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = (box.top + box.height / 2 - vh / 2) / vh;
      el.style.transform = `translate3d(0, ${(progress * this.parallax() * 100).toFixed(2)}px, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
      if (visible) onScroll();
    });
    observer.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    this.cleanup = () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }

  ngOnDestroy() {
    this.cleanup?.();
  }
}
