import rss from '@astrojs/rss';
import { entryHref, getEntries } from './content';
import { site } from '../config/site';
import { withBase, type Lang } from './i18n';

export async function feed(lang: Lang, origin: URL) {
  const entries = (await getEntries()).filter((entry) => entry.data.lang === lang);
  return rss({
    site: new URL(withBase(lang === 'en' ? 'en/' : ''), origin),
    title: `${site.name} | ${site.names[lang]}`,
    description: site.descriptions[lang],
    customData: `<language>${lang}</language>`,
    items: entries.map((entry) => ({
      title: entry.data.title,
      description: entry.data.description,
      pubDate: entry.data.date,
      link: new URL(entryHref(entry), origin).href,
      categories: entry.data.tags,
    })),
  });
}
