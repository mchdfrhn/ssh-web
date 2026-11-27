import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Observer } from "gsap/Observer";

/** Seconds each project stays on screen while auto-rotating. */
const DWELL = 6;

/**
 * Hero showcase: real project screens rotating with a before → after story.
 * Auto-rotation pauses on hover, focus, when off-screen, when the tab is in the
 * background, or via the pause button (WCAG 2.2.2). Reduced motion: no
 * auto-rotation and instant switches.
 */
export function initShowcase(): void {
  const root = document.querySelector<HTMLElement>("[data-showcase]");
  if (!root) return;
  gsap.registerPlugin(ScrollTrigger, Observer);
  const all = (sel: string) => Array.from(root.querySelectorAll<HTMLElement>(sel));
  const media = all("[data-slide-media]");
  const slides = all("[data-slide]");
  const hosts = all("[data-slide-part]");
  const tabs = all("[data-slide-tab]");
  const bars = all("[data-slide-progress]");
  const toggle = root.querySelector<HTMLButtonElement>("[data-showcase-toggle]");
  const icon = root.querySelector<HTMLElement>("[data-toggle-icon]");
  const scan = root.querySelector<HTMLElement>("[data-scanline]");
  const n = slides.length;
  if (n < 2) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  let current = 0;
  let timer: gsap.core.Tween | null = null;
  let switching: gsap.core.Timeline | null = null;
  const state = { user: false, hover: false, focus: false, inView: true };

  const setVisible = (i: number, on: boolean) => {
    media[i].hidden = slides[i].hidden = hosts[i].hidden = !on;
    if (on) hosts[i].removeAttribute("aria-hidden");
    else hosts[i].setAttribute("aria-hidden", "true");
  };

  function startTimer() {
    timer?.kill();
    bars.forEach((b, k) => gsap.set(b, { scaleX: k === current && reduce.matches ? 1 : 0 }));
    if (reduce.matches) return;
    timer = gsap.fromTo(bars[current], { scaleX: 0 }, { scaleX: 1, duration: DWELL, ease: "none", onComplete: () => go((current + 1) % n, true) });
    sync();
  }

  function sync() {
    if (!timer) return;
    const paused = state.user || state.hover || state.focus || !state.inView || document.hidden;
    timer.paused(paused);
  }

  function go(i: number, animate: boolean) {
    if (i === current) return;
    const prev = current;
    current = i;
    tabs.forEach((t, k) => t.setAttribute("aria-pressed", String(k === i)));
    switching?.progress(1);
    setVisible(i, true);

    if (!animate || reduce.matches) {
      setVisible(prev, false);
      startTimer();
      return;
    }

    const outLines = slides[prev].querySelectorAll("[data-slide-line]");
    const inLines = slides[i].querySelectorAll("[data-slide-line]");
    const img = media[i].querySelector("img");
    gsap.set(media[i], { zIndex: 2 });
    gsap.set(media[prev], { zIndex: 1 });

    switching = gsap
      .timeline({
        defaults: { ease: "expo.out" },
        onComplete: () => {
          setVisible(prev, false);
          gsap.set([media[i], media[prev], ...outLines, ...inLines, hosts[prev], hosts[i]], { clearProps: "all" });
          if (img) gsap.set(img, { clearProps: "transform" });
          switching = null;
        },
      })
      .fromTo(media[i], { clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0%)", duration: 1 }, 0)
      .fromTo(img, { scale: 1.08 }, { scale: 1, duration: 1.4 }, 0)
      .to(media[prev], { xPercent: -6, opacity: 0.4, duration: 1 }, 0)
      .to(outLines, { opacity: 0, y: -8, duration: 0.25, ease: "power2.in", stagger: 0.03 }, 0)
      .to(hosts[prev], { opacity: 0, duration: 0.2 }, 0)
      .fromTo(hosts[i], { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.2)
      .fromTo(inLines, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.07 }, 0.25);

    if (scan) {
      switching
        .set(scan, { top: 0, opacity: 0.9 }, 0.1)
        .to(scan, { top: "100%", duration: 0.9, ease: "power2.inOut" }, 0.1)
        .to(scan, { opacity: 0, duration: 0.2 }, 0.85);
    }
    startTimer();
  }

  tabs.forEach((tab, k) =>
    tab.addEventListener("click", () => {
      go(k, true);
      if (k === current) startTimer();
    }),
  );

  toggle?.addEventListener("click", () => {
    state.user = !state.user;
    toggle.setAttribute("aria-label", state.user ? toggle.dataset.labelPlay! : toggle.dataset.labelPause!);
    if (icon) icon.textContent = state.user ? "▶" : "❚❚";
    sync();
  });

  root.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "mouse") (state.hover = true), sync();
  });
  root.addEventListener("pointerleave", () => ((state.hover = false), sync()));
  root.addEventListener("focusin", () => ((state.focus = true), sync()));
  root.addEventListener("focusout", (e) => {
    if (!root.contains(e.relatedTarget as Node)) (state.focus = false), sync();
  });
  // Horizontal swipe on the screen area: left → next project, right → previous.
  const swipe = root.querySelector<HTMLElement>("[data-swipe]");
  if (swipe) {
    let startX = 0;
    let startY = 0;
    Observer.create({
      target: swipe,
      type: "touch,pointer",
      dragMinimum: 6,
      onPress: (self) => {
        startX = self.x ?? 0;
        startY = self.y ?? 0;
      },
      onRelease: (self) => {
        const dx = (self.x ?? 0) - startX;
        const dy = (self.y ?? 0) - startY;
        if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
        go((current + (dx < 0 ? 1 : n - 1)) % n, true);
      },
    });
  }

  document.addEventListener("visibilitychange", sync);
  ScrollTrigger.create({ trigger: root, start: "top bottom", end: "bottom top", onToggle: (self) => ((state.inView = self.isActive), sync()) });
  reduce.addEventListener("change", startTimer);

  startTimer();
}
