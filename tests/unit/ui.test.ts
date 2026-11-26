import { expect, test } from "vitest";
import { t } from "../../src/i18n/ui";

function shape(o: unknown, prefix = ""): string[] {
  if (Array.isArray(o)) return o.flatMap((v, i) => shape(v, `${prefix}[${i}]`));
  if (o && typeof o === "object")
    return Object.entries(o).flatMap(([k, v]) => shape(v, prefix ? `${prefix}.${k}` : k));
  return [prefix];
}
function values(o: unknown): unknown[] {
  if (o && typeof o === "object") return Object.values(o).flatMap(values);
  return [o];
}

test("kamus id dan en punya key yang identik", () => {
  expect(shape(t("en")).sort()).toEqual(shape(t("id")).sort());
});

test("tidak ada string kosong", () => {
  for (const l of ["id", "en"] as const)
    for (const v of values(t(l))) if (typeof v === "string") expect(v.trim().length).toBeGreaterThan(0);
});
