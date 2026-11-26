import { expect, test } from "@playwright/test";

test.describe("menu mobile", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("buka, lalu Escape menutup dan mengembalikan fokus", async ({ page }) => {
    await page.goto("/");
    const toggle = page.locator("[data-menu-toggle]");
    const panel = page.locator("#mobile-menu");
    await expect(panel).toBeHidden();
    await toggle.click();
    await expect(panel).toBeVisible();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
    await expect(toggle).toBeFocused();
  });

  test("tautan di menu menuju halaman bahasa yang sama", async ({ page }) => {
    await page.goto("/en/");
    await page.locator("[data-menu-toggle]").click();
    await page.locator("#mobile-menu").getByRole("link", { name: /Work/ }).click();
    await expect(page).toHaveURL(/\/en\/work\/$/);
  });
});

test.describe("desktop", () => {
  test.use({ viewport: { width: 1280, height: 800 } });
  test("tombol menu tidak terlihat", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("[data-menu-toggle]")).toBeHidden();
  });
});
