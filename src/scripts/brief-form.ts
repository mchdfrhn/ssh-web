import { buildBriefMessage, buildWhatsAppUrl, validateBrief, type Brief } from "../lib/whatsapp";
import type { Locale } from "../i18n/routes";

const ORDER: (keyof Brief)[] = ["name", "company", "email", "whatsapp", "projectType", "description"];

export function initBriefForm(): void {
  const form = document.querySelector<HTMLFormElement>("[data-brief-form]");
  if (!form) return;
  const locale = form.dataset.locale as Locale;
  const messages = JSON.parse(form.dataset.errors!) as Record<string, string>;
  form.querySelector<HTMLButtonElement>("[data-brief-submit]")?.removeAttribute("disabled");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const result = validateBrief(data);

    form.querySelectorAll<HTMLElement>("[data-error-for]").forEach((el) => (el.textContent = ""));
    form.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));

    if (!result.ok) {
      for (const [field, code] of Object.entries(result.errors)) {
        const out = form.querySelector<HTMLElement>(`[data-error-for="${field}"]`);
        if (out) out.textContent = messages[code!];
        form.querySelectorAll(`[name="${field}"]`).forEach((el) => el.setAttribute("aria-invalid", "true"));
      }
      const first = ORDER.find((k) => k in result.errors);
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const msg = buildBriefMessage(result.brief, locale);
    window.location.href = buildWhatsAppUrl(form.dataset.number!, msg);
  });
}
