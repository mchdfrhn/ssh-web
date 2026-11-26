import type { Locale } from "../i18n/routes";

export type MetricKey = "employees" | "requests" | "imports";

export interface Metric {
  workKey: string;
  value: string;
  label: Record<Locale, string>;
}

/** The only figures the site may show — all taken from real project data. */
export const metrics: Record<MetricKey, Metric> = {
  employees: {
    workKey: "dashboard-kepegawaian",
    value: "140+",
    label: { id: "pegawai terkelola", en: "employees managed" },
  },
  requests: {
    workKey: "sipekad",
    value: "227",
    label: { id: "pengajuan diproses", en: "requests processed" },
  },
  imports: {
    workKey: "ruang-sdm",
    value: "68",
    label: { id: "data, 0 error impor", en: "records, 0 import errors" },
  },
};
