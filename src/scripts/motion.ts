import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";

/**
 * Site-wide motion layer. Markup opts in with data attributes:
 *   data-reveal         fade/rise in, batched so neighbours stagger
 *   data-reveal-lines   hero headline (pre-split lines with data-line)
 *   data-split          heading split into masked lines by SplitText
 *   data-scramble       mono label decoded with ScrambleText
 *   data-draw / -wipe   left-to-right clip reveal
 *   data-media          image frame wiped open from the bottom
 *   data-parallax       image drift while scrolling (desktop)
 *   data-magnetic       button follows the pointer slightly (fine pointers)
 *   data-hover-row      row whose title/arrow nudge on hover (fine pointers)
 * Initial hidden states live in global.css under html.js:not(.motion-off),
 * so no-JS and reduced-motion visitors always see finished content.
 */

const root = document.documentElement;
const $ = (sel: string, scope: ParentNode = document): HTMLElement[] => Array.from(scope.querySelectorAll<HTMLElement>(sel));

const SCRAMBLE_CHARS = "01/<>_-+:";

/** Elements entering the viewport together rise in as one staggered group. */
function batchReveal(y: number, duration: number) {
  const els = $("[data-reveal]");
  gsap.set(els, { opacity: 0, y });
  ScrollTrigger.batch(els, {
    start: "top 92%",
    once: true,
    batchMax: 8,
    // Cap the total stagger: a fast jump down the page can enter many elements at once.
    onEnter: (batch) =>
      gsap.to(batch, { opacity: 1, y: 0, duration, ease: "power3.out", stagger: Math.min(0.09, 0.4 / batch.length), overwrite: true, clearProps: "transform" }),
  });
}

function heroHeadline(desktop: boolean) {
  const lines = $("[data-reveal-lines] [data-line]");
  if (!lines.length) return;
  gsap.fromTo(lines, { yPercent: 105, y: 0 }, { yPercent: 0, y: 0, duration: desktop ? 1.1 : 0.6, ease: "expo.out", stagger: 0.09, delay: 0.1 });
}

/** Headings split into masked lines that slide up; re-split on resize/font load. */
function splitHeadings(desktop: boolean) {
  for (const el of $("[data-split]")) {
    let played = false;
    SplitText.create(el, {
      type: "lines",
      mask: "lines",
      linesClass: "split-line",
      autoSplit: true,
      onSplit(self) {
        gsap.set(el, { opacity: 1 });
        if (played) return;
        return gsap.from(self.lines, {
          yPercent: 110,
          duration: desktop ? 1 : 0.6,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onComplete: () => void (played = true),
        });
      },
    });
  }
}

function scrambleLabels() {
  for (const el of $("[data-scramble]")) {
    const text = el.textContent ?? "";
    if (!text.trim()) continue;
    el.setAttribute("aria-label", text);
    ScrollTrigger.create({
      trigger: el,
      start: "top 95%",
      once: true,
      onEnter: () =>
        gsap.to(el, {
          duration: Math.min(1.4, 0.4 + text.length * 0.03),
          scrambleText: { text, chars: SCRAMBLE_CHARS, speed: 0.5, revealDelay: 0.15 },
          onComplete: () => el.removeAttribute("aria-label"),
        }),
    });
  }
}

/** Clip-path wipes: lines draw left→right, image frames open from the bottom. */
function wipes(desktop: boolean) {
  for (const el of $("[data-draw], [data-wipe]")) {
    gsap.fromTo(
      el,
      { clipPath: "inset(0 100% 0 0)", opacity: 1 },
      {
        clipPath: "inset(0 0% 0 0)",
        duration: desktop ? 1.2 : 0.7,
        ease: "expo.inOut",
        clearProps: "clipPath",
        scrollTrigger: { trigger: el, start: "top 95%", once: true },
      },
    );
  }
  // Keep the final inline clip-path here: the CSS initial state also uses clip-path.
  for (const el of $("[data-media]")) {
    const img = el.querySelector("img");
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 88%", once: true } });
    tl.fromTo(el, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: desktop ? 1.1 : 0.7, ease: "expo.out" });
    if (img && !desktop) tl.from(img, { scale: 1.15, duration: 1.1, ease: "expo.out", clearProps: "transform" }, 0);
  }
}

function heroPanel() {
  const panel = document.querySelector<HTMLElement>("[data-hero-panel]");
  if (!panel) return;
  const pulse = panel.querySelector("[data-pulse]");
  if (pulse) gsap.to(pulse, { opacity: 0.2, duration: 0.8, ease: "sine.inOut", repeat: -1, yoyo: true });
}

function parallax() {
  for (const img of $("[data-parallax]")) {
    gsap.fromTo(
      img,
      { yPercent: -4, scale: 1.1 },
      { yPercent: 4, scale: 1.1, ease: "none", scrollTrigger: { trigger: img, start: "top bottom", end: "bottom top", scrub: true } },
    );
  }
}

/** Lime bar at the top of the viewport tracking reading progress. */
function scrollProgress() {
  const bar = document.querySelector<HTMLElement>("[data-scroll-progress]");
  if (!bar) return;
  gsap.to(bar, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
}

/** Process steps: a lime rule fills across the grid as it scrolls through. */
function stepProgress() {
  for (const bar of $("[data-step-progress]")) {
    const list = bar.closest("[data-steps]")!;
    gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: list, start: "top 80%", end: "bottom 60%", scrub: 0.5 } });
  }
}

/** Sticky header slides away on scroll down and back on scroll up or focus. */
function smartHeader() {
  const header = document.querySelector<HTMLElement>("[data-header]");
  if (!header) return;
  let hidden = false;
  // The transform is cleared once the header is back: a transformed ancestor
  // would trap the position:fixed mobile menu panel inside the header box.
  const set = (hide: boolean) => {
    if (hide === hidden) return;
    hidden = hide;
    gsap.to(header, {
      yPercent: hide ? -100 : 0,
      duration: 0.35,
      ease: "power3.out",
      overwrite: true,
      onComplete: hide ? undefined : () => void gsap.set(header, { clearProps: "transform" }),
    });
  };
  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: (self) => {
      if (document.body.style.overflow === "hidden") return; // mobile menu open
      set(self.direction === 1 && self.scroll() > 160);
    },
  });
  header.addEventListener("focusin", () => set(false));
  return () => gsap.set(header, { clearProps: "transform" });
}

/** Primary buttons lean toward the pointer; the arrow leads a little further. */
function magnetic() {
  const cleanups: (() => void)[] = [];
  for (const btn of $("[data-magnetic]")) {
    const arrow = btn.querySelector<HTMLElement>("[data-btn-arrow]");
    const bx = gsap.quickTo(btn, "x", { duration: 0.5, ease: "power3.out" });
    const by = gsap.quickTo(btn, "y", { duration: 0.5, ease: "power3.out" });
    const ax = arrow ? gsap.quickTo(arrow, "x", { duration: 0.4, ease: "power3.out" }) : null;
    const move = (e: PointerEvent) => {
      const r = btn.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      bx(dx * 0.22);
      by(dy * 0.3);
      ax?.(4 + dx * 0.06);
    };
    const leave = () => {
      bx(0);
      by(0);
      ax?.(0);
    };
    btn.addEventListener("pointermove", move);
    btn.addEventListener("pointerleave", leave);
    cleanups.push(() => {
      btn.removeEventListener("pointermove", move);
      btn.removeEventListener("pointerleave", leave);
      gsap.set(arrow ? [btn, arrow] : btn, { clearProps: "transform" });
    });
  }
  return () => cleanups.forEach((c) => c());
}

function hoverRows() {
  const cleanups: (() => void)[] = [];
  for (const row of $("[data-hover-row]")) {
    const parts = $("[data-hover-title], [data-hover-arrow]", row);
    const [title, arrow] = parts;
    if (!title || !arrow) continue;
    const enter = () => {
      gsap.to(title, { x: 10, duration: 0.45, ease: "power3.out" });
      gsap.to(arrow, { x: 8, duration: 0.45, ease: "power3.out" });
    };
    const leave = () => gsap.to(parts, { x: 0, duration: 0.45, ease: "power3.out" });
    row.addEventListener("pointerenter", enter);
    row.addEventListener("pointerleave", leave);
    cleanups.push(() => {
      row.removeEventListener("pointerenter", enter);
      row.removeEventListener("pointerleave", leave);
      gsap.set(parts, { clearProps: "transform" });
    });
  }
  return () => cleanups.forEach((c) => c());
}

/** Pointer lights up the blueprint grid at the top of the page. */
function spotlight() {
  const el = document.querySelector<HTMLElement>("[data-spotlight]");
  if (!el) return;
  const pos = { x: -999, y: -999 };
  const apply = () => {
    el.style.setProperty("--mx", `${pos.x}px`);
    el.style.setProperty("--my", `${pos.y}px`);
  };
  const tx = gsap.quickTo(pos, "x", { duration: 0.6, ease: "power3.out", onUpdate: apply });
  const ty = gsap.quickTo(pos, "y", { duration: 0.6, ease: "power3.out", onUpdate: apply });
  let visible = false;
  const move = (e: PointerEvent) => {
    const y = e.pageY;
    const inside = y < 720;
    if (inside !== visible) {
      visible = inside;
      gsap.to(el, { opacity: inside ? 1 : 0, duration: 0.4 });
    }
    if (inside) {
      if (pos.x < 0) {
        pos.x = e.pageX;
        pos.y = y;
      }
      tx(e.pageX);
      ty(y);
    }
  };
  window.addEventListener("pointermove", move, { passive: true });
  return () => {
    window.removeEventListener("pointermove", move);
    gsap.set(el, { opacity: 0 });
  };
}

export function initMotion(): void {
  try {
    gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin);
    const mm = gsap.matchMedia();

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

        heroHeadline(desktop);
        batchReveal(desktop ? 24 : 12, desktop ? 0.9 : 0.5);
        splitHeadings(desktop);
        scrambleLabels();
        wipes(desktop);
        heroPanel();
        scrollProgress();
        stepProgress();
        const undoHeader = smartHeader();
        if (desktop) parallax();
        return () => undoHeader?.();
      },
    );

    // Pointer-driven effects only where there is a precise pointer to follow.
    mm.add("(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const undo = [magnetic(), hoverRows(), spotlight()];
      return () => undo.forEach((u) => u?.());
    });

    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    root.classList.add("motion-ready");
  } catch (err) {
    root.classList.remove("js");
    console.error(err);
  }
}
