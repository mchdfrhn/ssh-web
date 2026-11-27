import { expect, test } from "vitest";
import { showcase } from "../../src/data/showcase";

test("showcase hero memuat tiga proyek, tanpa angka", () => {
  expect(showcase.map((s) => s.workKey)).toEqual(["dashboard-kepegawaian", "sipekad", "ruang-sdm"]);
  for (const s of showcase)
    for (const text of [s.before.id, s.before.en, s.after.id, s.after.en]) expect(text, text).not.toMatch(/\d/);
});
