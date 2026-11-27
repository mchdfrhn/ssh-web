import { describe, expect, test } from "vitest";
import { buildBriefMessage, buildWhatsAppUrl, validateBrief, type Brief } from "../../src/lib/whatsapp";

const b: Brief = {
  name: "Ana & Co",
  company: "PT A#B",
  email: "a@b.co",
  whatsapp: "0812-3456-789",
  projectType: "systems",
  description: "Butuh dashboard?\nBaris dua 🚀 50% lebih cepat",
};

describe("buildBriefMessage", () => {
  test("pembuka bahasa Indonesia dan isi utuh", () => {
    const msg = buildBriefMessage(b, "id");
    expect(msg.startsWith("Halo Surupan, saya ingin mendiskusikan proyek.")).toBe(true);
    expect(msg).toContain("Baris dua 🚀 50% lebih cepat");
    expect(msg).toContain("Sistem & aplikasi");
    expect(msg).not.toMatch(/undefined|null/);
  });
  test("field opsional kosong tidak ditulis", () => {
    const msg = buildBriefMessage(b, "id");
    expect(msg).not.toMatch(/Target waktu|Tahu dari/);
    const withOpt = buildBriefMessage({ ...b, timeline: "1-3m", source: "LinkedIn" }, "id");
    expect(withOpt).toContain("Target waktu: 1–3 bulan");
    expect(withOpt).toContain("Tahu dari: LinkedIn");
  });
  test("pembuka bahasa Inggris", () => {
    const msg = buildBriefMessage(b, "en");
    expect(msg.startsWith("Hi Surupan, I'd like to discuss a project.")).toBe(true);
    expect(msg).toContain("Systems & applications");
  });
});

describe("buildWhatsAppUrl", () => {
  test("encode utuh dan bisa didekode kembali", () => {
    const msg = buildBriefMessage(b, "id");
    const url = buildWhatsAppUrl("6285771826637", msg);
    expect(url.startsWith("https://wa.me/6285771826637?text=")).toBe(true);
    expect(decodeURIComponent(url.split("?text=")[1])).toBe(msg);
    expect(url.split("?text=")[1]).not.toMatch(/[#&\n ]/);
  });
  test("nomor dibersihkan dari non-digit", () => {
    expect(buildWhatsAppUrl("+62 857-7182-6637", "x")).toBe("https://wa.me/6285771826637?text=x");
  });
});

describe("validateBrief", () => {
  test("brief lengkap valid", () => {
    expect(validateBrief(b)).toMatchObject({ ok: true, brief: b });
  });
  test("deskripsi terlalu pendek", () => {
    expect(validateBrief({ ...b, description: "pendek" })).toMatchObject({ ok: false, errors: { description: "description" } });
  });
  test("nomor WA kurang dari 9 digit", () => {
    expect(validateBrief({ ...b, whatsapp: "12-34" })).toMatchObject({ ok: false, errors: { whatsapp: "whatsapp" } });
  });
  test("email tidak valid", () => {
    expect(validateBrief({ ...b, email: "a@b" })).toMatchObject({ ok: false, errors: { email: "email" } });
  });
  test("semua wajib kosong menghasilkan error per field", () => {
    const r = validateBrief({});
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(["company", "description", "email", "name", "projectType", "whatsapp"]);
  });
  test("spasi saja dianggap kosong dan nilai di-trim", () => {
    expect(validateBrief({ ...b, name: "   " }).ok).toBe(false);
    const r = validateBrief({ ...b, name: "  Ana  " });
    expect(r.ok && r.brief.name).toBe("Ana");
  });
});
