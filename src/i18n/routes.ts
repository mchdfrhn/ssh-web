export type Locale = "id" | "en";
export const defaultLocale: Locale = "en";
export const locales: Locale[] = ["en", "id"];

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
  home: { en: "/", id: "/id/" },
  work: { en: "/work/", id: "/id/karya/" },
  workDetail: { en: "/work/:slug/", id: "/id/karya/:slug/" },
  services: { en: "/services/", id: "/id/layanan/" },
  serviceDetail: { en: "/services/:slug/", id: "/id/layanan/:slug/" },
  sectorDetail: { en: "/sectors/:slug/", id: "/id/sektor/:slug/" },
  process: { en: "/process/", id: "/id/cara-kerja/" },
  about: { en: "/about/", id: "/id/tentang/" },
  insights: { en: "/insights/", id: "/id/insights/" },
  insightDetail: { en: "/insights/:slug/", id: "/id/insights/:slug/" },
  start: { en: "/start-a-project/", id: "/id/mulai-proyek/" },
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
  return /^\/id(\/|$)/.test(pathname) ? "id" : "en";
}
