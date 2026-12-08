export const languages = ['zh-CN', 'en'] as const;
export type Lang = typeof languages[number];
export const languageNames = { 'zh-CN': '简体中文', en: 'English' };
export const otherLang = (lang: Lang): Lang => lang === 'en' ? 'zh-CN' : 'en';

export function localPath(lang: Lang, path = '') {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return `${lang === 'en' ? '/en' : ''}/${clean ? `${clean}/` : ''}`;
}

export function withBase(path: string) {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}

export const href = (lang: Lang, path = '') => withBase(localPath(lang, path));

export function formatDate(date: Date, lang: Lang) {
  return new Intl.DateTimeFormat(lang, { dateStyle: 'medium', timeZone: 'UTC' }).format(date);
}

export const strings = {
  'zh-CN': {
    home: '首页', notes: '学习笔记', research: '科研项目', journal: '写作手记', about: '关于',
    skip: '跳到正文', menu: '菜单', navigation: '主导航', search: '搜索档案', theme: '切换外观',
    language: '切换语言', onlyLanguage: '这篇内容目前仅提供简体中文版本。',
    backToTop: '回到顶部', email: '邮件', archive: '浏览档案', footerNav: '页脚导航',
    featured: '本期精选', latest: '最近更新', exploring: '正在探索', pillars: '栏目索引',
    all: '全部', topics: '标签', category: '分类', status: '状态', browseTags: '浏览全部标签',
    noEntries: '这个栏目暂时还没有内容。', noTags: '暂时还没有标签。', entry: '篇内容', entries: '篇内容',
    published: '发布于', updated: '更新于', reading: '分钟阅读', toc: '本文目录',
    progress: '阅读进度', previous: '上一篇', next: '下一篇', pagination: '分页',
    related: '延伸阅读', references: '参考资料', links: '项目链接', start: '开始时间', end: '结束时间',
    sample: '演示内容', sampleInfo: '这是一条内容录入示例。',
    query: '输入标题、主题或关键词…', searchIntro: '在学习笔记、科研项目与写作手记中搜索。',
    searchLanguage: '搜索语言', searchPrompt: '输入关键词开始搜索。', searching: '正在搜索…',
    noResults: '未找到相关内容。', searchError: '搜索暂时无法加载，请稍后重试。', result: '条搜索结果',
    searchDev: '请先运行 npm run build，再通过 npm run preview 使用搜索。', results: '条搜索结果',
    noscript: '搜索需要启用 JavaScript。', notFound: '页面未找到', returnHome: '返回首页',
    bio: '个人简介', interests: '研究兴趣', learning: '学习方向', stack: '工具与技术',
    timeline: '学习轨迹', contact: '联系方式', githubProfile: 'GitHub 个人主页', siteRepo: '网站代码仓库',
    diagramError: '图表暂时无法渲染，以下为图表源码。',
  },
  en: {
    home: 'Home', notes: 'Notes', research: 'Research', journal: 'Journal', about: 'About',
    skip: 'Skip to content', menu: 'Menu', navigation: 'Main navigation', search: 'Search the archive', theme: 'Toggle appearance',
    language: 'Switch language', onlyLanguage: 'This entry is currently available in English only.',
    backToTop: 'Back to top', email: 'Email', archive: 'Browse the archive', footerNav: 'Footer navigation',
    featured: 'Editor’s picks', latest: 'Recently updated', exploring: 'Currently exploring', pillars: 'In the archive',
    all: 'All', topics: 'Tags', category: 'Category', status: 'Status', browseTags: 'Browse all tags',
    noEntries: 'There are no entries here yet.', noTags: 'There are no tags yet.', entry: 'entry', entries: 'entries',
    published: 'Published', updated: 'Updated', reading: 'min read', toc: 'On this page',
    progress: 'Reading progress', previous: 'Previous', next: 'Next', pagination: 'Pagination',
    related: 'Further reading', references: 'References', links: 'Project links', start: 'Started', end: 'Ended',
    sample: 'Sample content', sampleInfo: 'This entry demonstrates how content is structured.',
    query: 'Search by title, topic, or keyword…', searchIntro: 'Search across notes, research projects, and journal essays.',
    searchLanguage: 'Search language', searchPrompt: 'Enter a keyword to start searching.', searching: 'Searching…',
    noResults: 'No matching entries found.', searchError: 'Search is temporarily unavailable. Please try again.', result: 'search result',
    searchDev: 'Run npm run build, then open npm run preview to use search.', results: 'search results',
    noscript: 'Search requires JavaScript.', notFound: 'Page not found', returnHome: 'Return home',
    bio: 'Introduction', interests: 'Research Interests', learning: 'Learning Directions', stack: 'Tools & Technologies',
    timeline: 'Learning Journey', contact: 'Contact', githubProfile: 'GitHub Profile', siteRepo: 'Site Repository',
    diagramError: 'The diagram could not be rendered. Its source is shown below.',
  },
};

export const sectionDescriptions = {
  notes: { 'zh-CN': '把学过的概念、推导和方法整理成可以随时回看的笔记。', en: 'Concepts, derivations, and methods collected for the next time I need them.' },
  research: { 'zh-CN': '从研究问题到方法与反思，保留项目展开的过程。', en: 'A record of research questions, methods, and the work that follows.' },
  journal: { 'zh-CN': '关于阅读、研究与写作的长短文章。', en: 'Essays and shorter pieces on reading, research, and writing.' },
};
