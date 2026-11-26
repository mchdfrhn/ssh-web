import { expect, test, type Page } from "@playwright/test";

async function opacities(page: Page) {
  return page.$$eval("[data-reveal]", (els) => els.map((e) => getComputedStyle(e).opacity));
}

test.describe("tanpa JS", () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  test("semua konten terlihat", async ({ page }) => {
    await page.goto("/");
    expect(new Set(await opacities(page))).toEqual(new Set(["1"]));
    await expect(page.locator("[data-hero-panel]")).toContainText("140+");
  });
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce", viewport: { width: 390, height: 844 } });
  test("animasi mati dan konten langsung tampil", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveClass(/motion-off/);
    expect(new Set(await opacities(page))).toEqual(new Set(["1"]));
    await expect(page.locator("[data-hero-panel]")).toContainText("140+");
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
  test("angka count-up berakhir di nilai asli", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("[data-hero-panel] [data-count]").first()).toHaveText("140+", { timeout: 3000 });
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
