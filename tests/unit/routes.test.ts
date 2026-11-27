import { describe, expect, test } from "vitest";
import { alternates, defaultLocale, localeFromPath, localizePath } from "../../src/i18n/routes";

test("bahasa default adalah en", () => {
  expect(defaultLocale).toBe("en");
});

describe("localizePath", () => {
  test("rute statis per bahasa", () => {
    expect(localizePath("home", "en")).toBe("/");
    expect(localizePath("home", "id")).toBe("/id/");
    expect(localizePath("start", "en")).toBe("/start-a-project/");
    expect(localizePath("start", "id")).toBe("/id/mulai-proyek/");
    expect(localizePath("process", "en")).toBe("/process/");
  });
  test("rute dengan slug", () => {
    expect(localizePath("serviceDetail", "en", { slug: "systems-applications" })).toBe("/services/systems-applications/");
    expect(localizePath("workDetail", "id", { slug: "sipekad" })).toBe("/id/karya/sipekad/");
  });
  test("rute ber-slug tanpa slug melempar error", () => {
    expect(() => localizePath("workDetail", "id")).toThrow();
  });
});

describe("alternates", () => {
  test("slug berbeda per bahasa", () => {
    expect(alternates("serviceDetail", { id: "sistem-aplikasi", en: "systems-applications" })).toEqual({
      en: "/services/systems-applications/",
      id: "/id/layanan/sistem-aplikasi/",
    });
  });
  test("rute statis", () => {
    expect(alternates("about")).toEqual({ en: "/about/", id: "/id/tentang/" });
  });
});

describe("localeFromPath", () => {
  test("deteksi segmen id tepat", () => {
    expect(localeFromPath("/id/karya/sipekad/")).toBe("id");
    expect(localeFromPath("/id")).toBe("id");
    expect(localeFromPath("/work/")).toBe("en");
    expect(localeFromPath("/idea-notes/")).toBe("en");
  });
});
