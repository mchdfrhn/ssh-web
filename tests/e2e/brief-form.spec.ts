import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 844 } });

test("submit kosong menampilkan error dan fokus ke nama", async ({ page }) => {
  await page.goto("/id/mulai-proyek/");
  await page.getByRole("button", { name: /Kirim lewat WhatsApp/ }).click();
  await expect(page.locator("[data-error-for]:not(:empty)")).toHaveCount(6);
  await expect(page.locator("#f-name")).toBeFocused();
  await expect(page.locator("#f-name")).toHaveAttribute("aria-invalid", "true");
});

test("isi valid membuka wa.me dengan pesan terformat", async ({ page }) => {
  await page.route("https://wa.me/**", (r) => r.abort());
  await page.goto("/start-a-project/");
  await page.fill("#f-name", "Ana & Co");
  await page.fill("#f-company", "PT A#B");
  await page.fill("#f-email", "ana@example.com");
  await page.fill("#f-whatsapp", "0812 3456 789");
  await page.locator("label", { hasText: "Systems & applications" }).click();
  await page.fill("#f-description", "We need a dashboard for 3 branches?\nLine two.");
  const req = page.waitForRequest((r) => r.url().startsWith("https://wa.me/"));
  await page.getByRole("button", { name: /Send via WhatsApp/ }).click();
  const url = (await req).url();
  expect(url.startsWith("https://wa.me/6285771826637?text=")).toBe(true);
  const text = decodeURIComponent(url.split("?text=")[1]);
  expect(text.startsWith("Hi Surupan, I'd like to discuss a project.")).toBe(true);
  expect(text).toContain("PT A#B");
  expect(text).toContain("Line two.");
});

test("JS form gagal dimuat: tombol kirim nonaktif dan data tidak masuk URL", async ({ page }) => {
  await page.route("**/*.js", (r) => r.abort());
  await page.goto("/id/mulai-proyek/");
  const submit = page.getByRole("button", { name: /Kirim lewat WhatsApp/ });
  await expect(submit).toBeDisabled();
  await page.fill("#f-name", "Ana");
  await page.fill("#f-email", "ana@example.com");
  await page.press("#f-email", "Enter");
  await page.waitForTimeout(300);
  expect(page.url()).not.toContain("ana%40example.com");
  expect(page.url()).not.toContain("name=");
});

test("JS form termuat: tombol kirim aktif", async ({ page }) => {
  await page.goto("/id/mulai-proyek/");
  await expect(page.getByRole("button", { name: /Kirim lewat WhatsApp/ })).toBeEnabled();
});
