type SearchResult = { url: string; excerpt: string; meta: { title?: string; type?: string } };
type Pagefind = {
  options(options: { baseUrl: string }): Promise<void>;
  search(query: string): Promise<{ results: { data: () => Promise<SearchResult> }[] }>;
};

const root = document.querySelector<HTMLElement>('[data-search]');
if (root) {
  const form = root.querySelector('form')!;
  const input = root.querySelector('input')!;
  const status = root.querySelector<HTMLElement>('[role="status"]')!;
  const list = root.querySelector('ol')!;
  const languageLinks = root.querySelectorAll<HTMLAnchorElement>('[data-search-language]');
  const { index, base, prompt, searching, empty, error, single, count } = root.dataset;
  let indexPromise: Promise<Pagefind> | undefined;
  let generation = 0;
  let timer: ReturnType<typeof setTimeout>;

  function loadIndex() {
    indexPromise ??= import(/* @vite-ignore */ index!).then(async (pagefind: Pagefind) => {
      await pagefind.options({ baseUrl: base! });
      return pagefind;
    }).catch((reason) => { indexPromise = undefined; throw reason; });
    return indexPromise;
  }

  function item({ url, meta, excerpt }: SearchResult) {
    const li = document.createElement('li');
    const link = document.createElement('a');
    link.href = url;
    link.textContent = meta.title || url;
    if (meta.type) {
      const badge = document.createElement('small');
      badge.className = 'eyebrow';
      badge.textContent = meta.type;
      li.append(badge);
    }
    const description = document.createElement('p');
    const parsed = new DOMParser().parseFromString(excerpt, 'text/html');
    for (const node of parsed.body.childNodes) {
      if (node instanceof HTMLElement && node.tagName === 'MARK') {
        const mark = document.createElement('mark');
        mark.textContent = node.textContent;
        description.append(mark);
      } else description.append(node.textContent ?? '');
    }
    li.append(link, description);
    return li;
  }

  async function run() {
    const request = ++generation;
    const query = input.value.trim();
    const current = new URL(location.href);
    if (query) current.searchParams.set('q', query);
    else current.searchParams.delete('q');
    history.replaceState(null, '', current);
    for (const link of languageLinks) link.search = current.search;
    list.replaceChildren();
    if (!query || !index) {
      status.textContent = query ? empty! : prompt!;
      return;
    }
    status.textContent = searching!;
    try {
      const engine = await loadIndex();
      const { results } = await engine.search(query);
      const items = await Promise.all(results.map((result) => result.data()));
      if (request !== generation) return;
      status.textContent = items.length ? `${items.length} ${items.length === 1 ? single : count}` : empty!;
      list.append(...items.map(item));
    } catch {
      if (request === generation) status.textContent = error!;
    }
  }

  input.value = new URL(location.href).searchParams.get('q') ?? '';
  form.addEventListener('submit', (event) => { event.preventDefault(); clearTimeout(timer); void run(); });
  input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(run, 220); });
  void run();
}
