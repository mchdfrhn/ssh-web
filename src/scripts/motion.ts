import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const root = document.documentElement;

function countUp(el: HTMLElement, duration: number) {
  const final = el.textContent ?? "";
  const match = final.match(/^(\D*)(\d+)(.*)$/);
  if (!match) return;
  const [, prefix, digits, suffix] = match;
  el.style.minWidth = `${el.getBoundingClientRect().width}px`;
  el.style.display = "inline-block";
  const state = { v: 0 };
  gsap.to(state, {
    v: Number(digits),
    duration,
    ease: "power2.out",
    onUpdate: () => (el.textContent = `${prefix}${Math.round(state.v)}${suffix}`),
    onComplete: () => (el.textContent = final),
  });
}

function reveal(targets: Element[], opts: { y: number; duration: number }) {
  for (const el of targets) {
    gsap.fromTo(
      el,
      { opacity: 0, y: opts.y },
      {
        opacity: 1,
        y: 0,
        duration: opts.duration,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: { trigger: el, start: "top 92%", once: true },
      },
    );
  }
}

export function initMotion(): void {
  try {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    const revealEls = gsap.utils.toArray<HTMLElement>("[data-reveal], [data-draw]");
    const lines = gsap.utils.toArray<HTMLElement>("[data-reveal-lines] [data-line]");
    const counts = gsap.utils.toArray<HTMLElement>("[data-count]");

    mm.add(
      {
        reduce: "(prefers-reduced-motion: reduce)",
        desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
      },
      (ctx) => {
        const { reduce, desktop } = ctx.conditions as Record<string, boolean>;
        if (reduce) {
          root.classList.add("motion-off");
          return;
        }
        root.classList.remove("motion-off");
        const duration = desktop ? 0.8 : 0.4;

        gsap.fromTo(lines, { yPercent: 105 }, { yPercent: 0, duration: desktop ? 1 : 0.6, ease: "power4.out", stagger: 0.08, clearProps: "transform" });
        reveal(revealEls, { y: desktop ? 16 : 10, duration });
        for (const el of counts) {
          ScrollTrigger.create({ trigger: el, start: "top 95%", once: true, onEnter: () => countUp(el, desktop ? 1.4 : 0.8) });
        }
        if (desktop) {
          for (const img of gsap.utils.toArray<HTMLElement>("[data-parallax]")) {
            gsap.fromTo(
              img,
              { yPercent: -3, scale: 1.08 },
              { yPercent: 3, scale: 1.08, ease: "none", scrollTrigger: { trigger: img, start: "top bottom", end: "bottom top", scrub: true } },
            );
          }
        }
      },
    );
    root.classList.add("motion-ready");
  } catch (err) {
    root.classList.remove("js");
    console.error(err);
  }
}
