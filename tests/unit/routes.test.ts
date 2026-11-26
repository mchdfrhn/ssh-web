import { describe, expect, test } from "vitest";
import { alternates, localeFromPath, localizePath } from "../../src/i18n/routes";

describe("localizePath", () => {
  test("rute statis per bahasa", () => {
    expect(localizePath("home", "id")).toBe("/");
    expect(localizePath("home", "en")).toBe("/en/");
    expect(localizePath("start", "id")).toBe("/mulai-proyek/");
    expect(localizePath("start", "en")).toBe("/en/start-a-project/");
    expect(localizePath("process", "en")).toBe("/en/process/");
  });
  test("rute dengan slug", () => {
    expect(localizePath("serviceDetail", "en", { slug: "systems-applications" })).toBe("/en/services/systems-applications/");
    expect(localizePath("workDetail", "id", { slug: "sipekad" })).toBe("/karya/sipekad/");
  });
  test("rute ber-slug tanpa slug melempar error", () => {
    expect(() => localizePath("workDetail", "id")).toThrow();
  });
});

describe("alternates", () => {
  test("slug berbeda per bahasa", () => {
    expect(alternates("serviceDetail", { id: "sistem-aplikasi", en: "systems-applications" })).toEqual({
      id: "/layanan/sistem-aplikasi/",
      en: "/en/services/systems-applications/",
    });
  });
  test("rute statis", () => {
    expect(alternates("about")).toEqual({ id: "/tentang/", en: "/en/about/" });
  });
});

describe("localeFromPath", () => {
  test("deteksi segmen en tepat", () => {
    expect(localeFromPath("/en/work/sipekad/")).toBe("en");
    expect(localeFromPath("/en")).toBe("en");
    expect(localeFromPath("/karya/")).toBe("id");
    expect(localeFromPath("/english-tips/")).toBe("id");
  });
});
