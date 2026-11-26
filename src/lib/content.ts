import { getCollection, type CollectionEntry } from "astro:content";
import type { Locale } from "../i18n/routes";

export type LocalizedCollection = "work" | "services" | "sectors" | "insights";

export function entryLocale(entry: { id: string }): Locale {
  return entry.id.startsWith("en/") ? "en" : "id";
}

function sortValue(entry: CollectionEntry<LocalizedCollection>): number {
  const d = entry.data as { order?: number; date?: Date };
  if (d.date) return -d.date.getTime();
  return d.order ?? 0;
}

export async function getLocalized<C extends LocalizedCollection>(
  collection: C,
  locale: Locale,
): Promise<CollectionEntry<C>[]> {
  const all = (await getCollection(collection)) as CollectionEntry<C>[];
  return all
    .filter((e) => entryLocale(e) === locale)
    .filter((e) => !(import.meta.env.PROD && (e.data as { draft?: boolean }).draft))
    .sort((a, b) => sortValue(a) - sortValue(b));
}

export async function counterpartSlugs(collection: LocalizedCollection, key: string): Promise<Record<Locale, string>> {
  const all = await getCollection(collection);
  const out = {} as Record<Locale, string>;
  for (const e of all) if ((e.data as { key: string }).key === key) out[entryLocale(e)] = (e.data as { pageSlug: string }).pageSlug;
  if (!out.id || !out.en) throw new Error(`Missing translation for ${collection}/${key}`);
  return out;
}
