import type { Locale } from "../i18n/routes";
import { t } from "../i18n/ui";

export const projectTypes = ["systems", "website", "care", "unsure"] as const;
export const timelines = ["asap", "1-3m", "3-6m", "flexible"] as const;

export type ProjectType = (typeof projectTypes)[number];
export type Timeline = (typeof timelines)[number];

export interface Brief {
  name: string;
  company: string;
  email: string;
  whatsapp: string;
  projectType: ProjectType;
  description: string;
  timeline?: Timeline;
  source?: string;
}

/** Error codes map 1:1 to keys of t(locale).start.form.errors. */
export type ErrorCode = "required" | "email" | "whatsapp" | "description" | "projectType";
export type BriefErrors = Partial<Record<keyof Brief, ErrorCode>>;

export function buildBriefMessage(brief: Brief, locale: Locale): string {
  const s = t(locale).start;
  const lines: [string, string | undefined][] = [
    [s.message.name, brief.name],
    [s.message.company, brief.company],
    [s.message.email, brief.email],
    [s.message.whatsapp, brief.whatsapp],
    [s.message.projectType, s.form.projectTypes[brief.projectType]],
    [s.message.timeline, brief.timeline ? s.form.timelines[brief.timeline] : undefined],
    [s.message.source, brief.source?.trim() || undefined],
  ];
  const body = lines.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`);
  return [s.message.intro, "", ...body, "", `${s.message.description}:`, brief.description].join("\n");
}

export function buildWhatsAppUrl(number: string, message: string): string {
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateBrief(
  input: Partial<Record<keyof Brief, string>>,
): { ok: true; brief: Brief } | { ok: false; errors: BriefErrors } {
  const v = (k: keyof Brief) => (input[k] ?? "").trim();
  const errors: BriefErrors = {};

  for (const k of ["name", "company", "email", "whatsapp", "description"] as const) if (!v(k)) errors[k] = "required";
  if (v("email") && !EMAIL.test(v("email"))) errors.email = "email";
  if (v("whatsapp") && v("whatsapp").replace(/\D/g, "").length < 9) errors.whatsapp = "whatsapp";
  if (v("description") && v("description").length < 20) errors.description = "description";
  if (!projectTypes.includes(v("projectType") as ProjectType)) errors.projectType = "projectType";

  if (Object.keys(errors).length) return { ok: false, errors };

  const timeline = timelines.includes(v("timeline") as Timeline) ? (v("timeline") as Timeline) : undefined;
  const brief: Brief = {
    name: v("name"),
    company: v("company"),
    email: v("email"),
    whatsapp: v("whatsapp"),
    projectType: v("projectType") as ProjectType,
    description: v("description"),
  };
  if (timeline) brief.timeline = timeline;
  if (v("source")) brief.source = v("source");
  return { ok: true, brief };
}
