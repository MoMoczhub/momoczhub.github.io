export const site = {
  name: 'Zhixuan Cheng',
  names: { 'zh-CN': '学习与思考档案', en: 'The Learning Archive' },
  descriptions: {
    'zh-CN': '一份持续生长的个人档案，收集学习笔记、科研项目与写作，留给值得重读的想法。',
    en: 'A growing archive of learning, research, and reflection. A place for ideas worth returning to.',
  },
  taglines: { 'zh-CN': '记录知识，也记录思考。', en: 'Ideas worth keeping.' },
  githubUsername: 'MoMoczhub',
  githubRepository: 'momoczhub.github.io',
  githubRepositoryUrl: '',
  url: '', // 仅填写域名，如 https://YOUR_GITHUB_USERNAME.github.io
  basePath: null as string | null, // null 自动推断，'/' 表示根目录
  email: '2559757557@qq.com',
  socialLinks: [] as { label: string; url: string }[],
  profile: {
    'zh-CN': {
      bio: '[在这里填写个人简介。]',
      interests: ['[研究兴趣]'], learning: ['[学习方向]'], stack: ['[技术栈]'],
      timeline: [{ date: '[年份]', event: '[经历]' }],
    },
    en: {
      bio: '[Write your biography here.]',
      interests: ['[Research interests]'], learning: ['[Learning directions]'], stack: ['[Technical stack]'],
      timeline: [{ date: '[Year]', event: '[Experience]' }],
    },
  },
  exploring: [
    { labels: { 'zh-CN': '统计学', en: 'Statistics' }, category: 'statistics' },
    { labels: { 'zh-CN': '机器学习', en: 'Machine Learning' }, category: 'machine-learning' },
    { labels: { 'zh-CN': '强化学习', en: 'Reinforcement Learning' }, category: 'reinforcement-learning' },
  ],
};

export const githubProfile = site.githubUsername === 'YOUR_GITHUB_USERNAME'
  ? undefined : `https://github.com/${site.githubUsername}`;
export const githubRepositoryUrl = site.githubRepositoryUrl || (
  githubProfile && site.githubRepository !== 'YOUR_REPOSITORY'
    ? `${githubProfile}/${site.githubRepository}` : undefined
);

export function deployment(repository = '', pagesOrigin = '', pagesBase = '') {
  const [owner, repo] = repository.split('/');
  const configuredOwner = site.githubUsername === 'YOUR_GITHUB_USERNAME' ? '' : site.githubUsername;
  const configuredRepo = site.githubRepository === 'YOUR_REPOSITORY' ? '' : site.githubRepository;
  const username = owner || configuredOwner;
  const repositoryName = repo || configuredRepo;
  const url = site.url || pagesOrigin || (username ? `https://${username}.github.io` : 'https://example.com');
  const projectBase = repositoryName && repositoryName.toLowerCase() !== `${username}.github.io`.toLowerCase()
    ? `/${repositoryName}` : '/';
  const base = site.basePath ?? (pagesBase || (pagesOrigin ? '/' : projectBase));
  return { url: new URL(url).origin, base: `/${base.replace(/^\/+|\/+$/g, '')}` };
}
