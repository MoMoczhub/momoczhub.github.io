import { getCollection, type CollectionEntry } from 'astro:content';
import { site } from '../config/site';
import { href, localPath, otherLang, type Lang } from './i18n';
import { categories } from './taxonomy';

export const collections = ['notes', 'projects', 'journal'] as const;
export type Collection = typeof collections[number];
export type Entry = CollectionEntry<Collection>;
export const sections = ['notes', 'research', 'journal'] as const;
export type Section = typeof sections[number];
export const sectionFor = { notes: 'notes', projects: 'research', journal: 'journal' } as const;

export const effectiveDate = (entry: Entry) => entry.data.updatedDate ?? entry.data.date;
export const recentFirst = (a: Entry, b: Entry) => effectiveDate(b).getTime() - effectiveDate(a).getTime()
  || a.id.localeCompare(b.id);
export const entrySlug = (entry: Entry) => entry.id.split('/').at(-1)!;
export const entryRoute = (entry: Entry) => `${sectionFor[entry.collection]}/${entrySlug(entry)}`;
export const entryHref = (entry: Entry) => href(entry.data.lang, entryRoute(entry));

export async function getEntries(): Promise<Entry[]> {
  const lists = await Promise.all(collections.map((collection) =>
    getCollection(collection, ({ data }) => !data.draft && (collection !== 'projects' || !data.sample)),
  ));
  const entries = lists.flat();
  const paths = new Set<string>();
  const translations = new Set<string>();
  for (const entry of entries) {
    const route = localPath(entry.data.lang, entryRoute(entry));
    const key = `${entry.collection}:${entry.data.translationKey}:${entry.data.lang}`;
    if (paths.has(route)) throw new Error(`Duplicate content path: ${route}`);
    if (translations.has(key)) throw new Error(`Duplicate translation: ${key}`);
    if (['category', 'status', 'page'].includes(entrySlug(entry))) throw new Error(`Reserved content slug: ${route}`);
    paths.add(route);
    translations.add(key);
  }
  return entries.sort(recentFirst);
}

export function translation(entry: Entry, entries: Entry[]) {
  return entries.find((candidate) => candidate.data.lang === otherLang(entry.data.lang)
    && candidate.collection === entry.collection && candidate.data.translationKey === entry.data.translationKey);
}

export function sectionEntries(entries: Entry[], section: Section, lang: Lang) {
  return entries.filter((entry) => sectionFor[entry.collection] === section && entry.data.lang === lang);
}

export function categoryKeys(entries: Entry[], section: Section) {
  const exploring = section === 'notes' ? site.exploring.map(({ category }) => category) : [];
  return [...new Set([...categories[section], ...exploring, ...entries.filter((entry) => sectionFor[entry.collection] === section)
    .map((entry) => entry.data.category)])];
}

export function tagKeys(entries: Entry[]) {
  return [...new Set(entries.flatMap((entry) => entry.data.tags))].sort();
}

export function recommendations(entry: Entry, entries: Entry[]) {
  const others = entries.filter((item) => item.collection !== entry.collection
    || item.data.translationKey !== entry.data.translationKey);
  const explicit = entry.data.related.flatMap((reference) => {
    const matches = others.filter((item) => `${item.collection}:${item.data.translationKey}` === reference);
    const match = matches.find((item) => item.data.lang === entry.data.lang) ?? matches[0];
    return match ? [match] : [];
  });
  const inferred = others.filter((item) => item.data.lang === entry.data.lang
    && (item.data.category === entry.data.category || item.data.tags.some((tag) => entry.data.tags.includes(tag))));
  return [...new Set([...explicit, ...inferred])].slice(0, 3);
}

export function readingMinutes(entry: Entry) {
  const text = entry.body ?? '';
  const han = text.match(/\p{Script=Han}/gu)?.length ?? 0;
  const words = text.match(/[\p{Script=Latin}\p{N}]+/gu)?.length ?? 0;
  return Math.max(1, Math.ceil(han / 450 + words / 220));
}
