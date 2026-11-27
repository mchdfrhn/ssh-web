import { expect, test } from "@playwright/test";

const VIEWPORTS = [
  [320, 568],
  [360, 740],
  [390, 844],
  [768, 1024],
  [1280, 800],
  [1440, 900],
] as const;

const PATHS = [
  "/",
  "/id/",
  "/id/karya/",
  "/id/karya/sipekad/",
  "/id/layanan/",
  "/id/layanan/sistem-aplikasi/",
  "/id/sektor/properti/",
  "/id/cara-kerja/",
  "/id/tentang/",
  "/insights/",
  "/id/insights/kapan-butuh-sistem-internal/",
  "/id/mulai-proyek/",
  "/start-a-project/",
];

for (const [w, h] of VIEWPORTS) {
  test.describe(`${w}x${h}`, () => {
    test.use({ viewport: { width: w, height: h } });
    for (const path of PATHS) {
      test(`${path} tanpa scroll horizontal`, async ({ page }) => {
        await page.goto(path);
        const { sw, iw } = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
        expect(sw, `scrollWidth ${sw} > ${iw}`).toBeLessThanOrEqual(iw);
        if (w <= 390) {
          const small = await page.$$eval("a, button", (els) =>
            els
              .filter((e) => {
                const r = e.getBoundingClientRect();
                const visible = r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== "hidden";
                const inProse = e.closest("p, li, .prose-ssh, figcaption") && e.tagName === "A" && !e.closest("nav");
                return visible && !inProse && r.height < 44 && r.width < 44;
              })
              .map((e) => `${e.tagName} "${(e.textContent ?? "").trim().slice(0, 30)}"`),
          );
          expect(small).toEqual([]);
        }
        await page.screenshot({ path: `test-results/screens/${w}-${path.replace(/\//g, "_") || "home"}.png`, fullPage: true });
      });
    }
  });
}
