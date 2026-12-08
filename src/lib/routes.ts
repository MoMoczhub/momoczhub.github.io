import { categoryKeys, entryRoute, getEntries, sectionEntries, sections, tagKeys, type Entry, type Section } from './content';
import { languages, localPath, type Lang } from './i18n';
import { statuses } from './taxonomy';

export type Archive = {
  section?: Section;
  filter?: { kind: 'category' | 'status' | 'tag'; value: string };
  entries: Entry[];
  total: number;
  page: number;
  pageCount: number;
  baseRoute: string;
};

type Route = { lang: Lang } & (
  | { view: 'home' | 'about' | 'search' | 'tags' }
  | { view: 'archive'; archive: Archive }
  | { view: 'entry'; entry: Entry }
);

const pageSize = 8;
export const paginatedRoute = (route: string, page: number) => page === 1 ? route : `${route}/page/${page}`;

export async function staticRoutes() {
  const entries = await getEntries();
  const routes = new Map<string, Route>();

  for (const lang of languages) {
    const add = (route: string, props: Route) => routes.set(localPath(lang, route), props);
    const addArchive = (baseRoute: string, list: Entry[], section?: Section, filter?: Archive['filter']) => {
      const pageCount = Math.max(1, Math.ceil(list.length / pageSize));
      for (let page = 1; page <= pageCount; page++) {
        add(paginatedRoute(baseRoute, page), {
          lang, view: 'archive', archive: {
            section, filter, total: list.length, page, pageCount, baseRoute,
            entries: list.slice((page - 1) * pageSize, page * pageSize),
          },
        });
      }
    };

    add('', { lang, view: 'home' });
    add('about', { lang, view: 'about' });
    add('search', { lang, view: 'search' });
    add('tags', { lang, view: 'tags' });

    for (const section of sections) {
      const list = sectionEntries(entries, section, lang);
      addArchive(section, list, section);
      for (const value of categoryKeys(entries, section)) {
        addArchive(`${section}/category/${value}`, list.filter(({ data }) => data.category === value), section, { kind: 'category', value });
      }
      if (section === 'research') {
        for (const value of statuses) {
          addArchive(`${section}/status/${value}`, list.filter((entry) => entry.collection === 'projects' && entry.data.status === value), section, { kind: 'status', value });
        }
      }
    }

    const localized = entries.filter(({ data }) => data.lang === lang);
    for (const value of tagKeys(entries)) {
      addArchive(`tags/${value}`, localized.filter(({ data }) => data.tags.includes(value)), undefined, { kind: 'tag', value });
    }
    for (const entry of localized) add(entryRoute(entry), { lang, view: 'entry', entry });
  }

  const paths = [...routes.keys()];
  return [...routes].map(([path, route]) => ({
    params: { path: path.slice(1, -1) || undefined },
    props: { route, paths, entries },
  }));
}
