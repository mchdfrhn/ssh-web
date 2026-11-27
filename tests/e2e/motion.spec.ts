import { expect, test, type Page } from "@playwright/test";

async function opacities(page: Page) {
  return page.$$eval("[data-reveal]", (els) => els.map((e) => getComputedStyle(e).opacity));
}

test.describe("tanpa JS", () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  test("semua konten terlihat", async ({ page }) => {
    await page.goto("/");
    expect(new Set(await opacities(page))).toEqual(new Set(["1"]));
    await expect(page.locator("[data-hero-panel]")).toContainText("PUSDATIN");
  });
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce", viewport: { width: 390, height: 844 } });
  test("animasi mati dan konten langsung tampil", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveClass(/motion-off/);
    expect(new Set(await opacities(page))).toEqual(new Set(["1"]));
    await expect(page.locator("[data-hero-panel]")).toContainText("PUSDATIN");
  });
});

test.describe("normal mobile", () => {
  test.use({ viewport: { width: 390, height: 844 } });
  test("animasi terpasang dan elemen terakhir muncul setelah scroll", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveClass(/motion-ready/);
    const last = page.locator("[data-reveal]").last();
    await last.scrollIntoViewIfNeeded();
    await expect.poll(() => last.evaluate((e) => getComputedStyle(e).opacity), { timeout: 2000 }).toBe("1");
  });
  test("showcase berganti otomatis ke proyek berikutnya", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('[data-slide-tab="1"]')).toHaveAttribute("aria-pressed", "true", { timeout: 9000 });
    await expect(page.locator('[data-slide="1"]')).toBeVisible();
  });
});

test.describe("modul JS gagal dimuat", () => {
  test.use({ viewport: { width: 390, height: 844 } });
  test("pengaman membuka konten dalam 3,5 detik", async ({ page }) => {
    await page.route("**/*.js", (r) => r.abort());
    await page.goto("/");
    await expect.poll(async () => [...new Set(await opacities(page))], { timeout: 3500, intervals: [250] }).toEqual(["1"]);
  });
});

test.describe("headline hero", () => {
  for (const [w, h] of [[390, 844], [1280, 800]] as const) {
    test(`baris headline tetap terlihat setelah animasi (${w}px)`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await page.goto("/");
      await page.waitForTimeout(2500);
      const offsets = await page.$$eval("[data-reveal-lines] [data-line]", (els) =>
        els.map((e) => {
          const r = e.getBoundingClientRect();
          const p = e.parentElement!.getBoundingClientRect();
          return Math.round(r.top - p.top);
        }),
      );
      expect(offsets.length).toBeGreaterThan(0);
      for (const o of offsets) expect(Math.abs(o)).toBeLessThanOrEqual(1);
    });
  }
});
