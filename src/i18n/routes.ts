export type Locale = "id" | "en";
export const locales: Locale[] = ["id", "en"];

export type RouteKey =
  | "home"
  | "work"
  | "workDetail"
  | "services"
  | "serviceDetail"
  | "sectorDetail"
  | "process"
  | "about"
  | "insights"
  | "insightDetail"
  | "start";

const table: Record<RouteKey, Record<Locale, string>> = {
  home: { id: "/", en: "/en/" },
  work: { id: "/karya/", en: "/en/work/" },
  workDetail: { id: "/karya/:slug/", en: "/en/work/:slug/" },
  services: { id: "/layanan/", en: "/en/services/" },
  serviceDetail: { id: "/layanan/:slug/", en: "/en/services/:slug/" },
  sectorDetail: { id: "/sektor/:slug/", en: "/en/sectors/:slug/" },
  process: { id: "/cara-kerja/", en: "/en/process/" },
  about: { id: "/tentang/", en: "/en/about/" },
  insights: { id: "/insights/", en: "/en/insights/" },
  insightDetail: { id: "/insights/:slug/", en: "/en/insights/:slug/" },
  start: { id: "/mulai-proyek/", en: "/en/start-a-project/" },
};

export function localizePath(key: RouteKey, locale: Locale, params?: { slug: string }): string {
  const pattern = table[key][locale];
  if (!pattern.includes(":slug")) return pattern;
  if (!params?.slug) throw new Error(`Route "${key}" requires a slug`);
  return pattern.replace(":slug", params.slug);
}

export function alternates(key: RouteKey, slugs?: Partial<Record<Locale, string>>): Record<Locale, string> {
  const out = {} as Record<Locale, string>;
  for (const l of locales) {
    const slug = slugs?.[l];
    out[l] = localizePath(key, l, slug ? { slug } : undefined);
  }
  return out;
}

export function localeFromPath(pathname: string): Locale {
  return /^\/en(\/|$)/.test(pathname) ? "en" : "id";
}
