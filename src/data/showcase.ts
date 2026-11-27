import type { Locale } from "../i18n/routes";

type Text = Record<Locale, string>;

export interface ShowcaseItem {
  workKey: string;
  /** Short project name for the hero showcase tabs. */
  short: string;
  /** How the work was done before the system — taken from the case study. */
  before: Text;
  /** What changed once the system was live — taken from the case study. */
  after: Text;
}

/**
 * Hero showcase, in display order. Deliberately no figures: counts like
 * employees or requests change over time and would need constant upkeep.
 */
export const showcase: ShowcaseItem[] = [
  {
    workKey: "dashboard-kepegawaian",
    short: "PUSDATIN",
    before: { id: "Rekap pegawai manual di Excel, berhari-hari", en: "Staff reports rebuilt by hand in Excel, taking days" },
    after: { id: "Dashboard real-time, laporan siap seketika", en: "A live dashboard, reports ready instantly" },
  },
  {
    workKey: "sipekad",
    short: "SIPEKAD",
    before: { id: "Surat akademik mengantre di atas kertas", en: "Academic letters queued on paper" },
    after: { id: "Pengajuan online, status dikirim via WhatsApp", en: "Online requests, status sent over WhatsApp" },
  },
  {
    workKey: "ruang-sdm",
    short: "RuangSDM",
    before: { id: "Data SDM tersebar di banyak file Excel", en: "HR data scattered across Excel files" },
    after: { id: "Satu sistem SDM, migrasi tanpa error", en: "One HR system, migrated without errors" },
  },
];
