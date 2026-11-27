import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Work index filter: cards re-flow with Flip; instant when motion is reduced. */
export function initWorkFilter(): void {
  const group = document.querySelector<HTMLElement>("[data-filters]");
  const cards = Array.from(document.querySelectorAll<HTMLElement>("[data-work-card]"));
  if (!group || !cards.length) return;
  gsap.registerPlugin(Flip);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  group.addEventListener("click", (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-filter]");
    if (!btn || btn.getAttribute("aria-pressed") === "true") return;
    const key = btn.dataset.filter;
    group.querySelectorAll("[data-filter]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    const apply = () => cards.forEach((c) => (c.hidden = key !== "all" && c.dataset.category !== key));

    if (reduce.matches) return apply();
    // Cards that haven't scrolled into view yet are still at their pre-reveal
    // opacity; settle them so Flip measures and shows finished cards.
    gsap.killTweensOf(cards);
    gsap.set(cards, { opacity: 1, y: 0 });
    const state = Flip.getState(cards);
    apply();
    Flip.from(state, {
      targets: cards,
      duration: 0.7,
      ease: "power3.inOut",
      absolute: true,
      nested: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, delay: 0.15, ease: "power3.out", clearProps: "transform" }),
      onLeave: (els) => gsap.to(els, { opacity: 0, y: -12, duration: 0.35, ease: "power2.in" }),
      onComplete: () => {
        gsap.set(cards, { clearProps: "transform" });
        ScrollTrigger.refresh();
      },
    });
  });
}
