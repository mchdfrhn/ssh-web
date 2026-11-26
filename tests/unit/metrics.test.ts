import { expect, test } from "vitest";
import { metrics } from "../../src/data/metrics";

test("hanya tiga metrik nyata dari data portofolio", () => {
  expect(Object.keys(metrics)).toEqual(["employees", "requests", "imports"]);
  expect(metrics.employees).toMatchObject({ workKey: "dashboard-kepegawaian", value: "140+" });
  expect(metrics.requests).toMatchObject({ workKey: "sipekad", value: "227" });
  expect(metrics.imports).toMatchObject({ workKey: "ruang-sdm", value: "68" });
  expect(metrics.employees.label).toEqual({ id: "pegawai terkelola", en: "employees managed" });
  expect(metrics.requests.label).toEqual({ id: "pengajuan diproses", en: "requests processed" });
  expect(metrics.imports.label).toEqual({ id: "data, 0 error impor", en: "records, 0 import errors" });
});
