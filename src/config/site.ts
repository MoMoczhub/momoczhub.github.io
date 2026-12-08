import type { Lang } from '../lib/i18n';

type ProfileGroup = { title: string; description?: string; items?: string[] };

type AcademicProfile = {
  bio: string[];
  interests: ProfileGroup[];
  learning: ProfileGroup[];
  stack: ProfileGroup[];
  timeline: { date: string; title: string; event: string }[];
};

const profile: Record<Lang, AcademicProfile> = {
  'zh-CN': {
    bio: [
      '我对统计学、数据分析和智能系统保持着持续的兴趣。面对一个问题，我习惯先梳理它的数学结构和模型假设，再把推导落实到可复查、可复现的分析与实验中。',
      '我的学习主要围绕统计建模、计量分析、机器学习和强化学习展开。课程、论文和动手实验帮助我理解方法为什么有效、在什么条件下适用。我也常比较不同学科处理相似问题的方式，看看哪些思路可以相互借鉴。',
      '这个网站是我的个人知识档案。我在这里整理学习笔记、论文阅读记录和阶段性的思考，记下自己如何理解一个问题，又如何逐渐形成判断。',
    ],
    interests: [
      { title: '统计建模与计量分析', description: '关注回归、分布建模与预测，以及如何量化不确定性并作出统计推断。' },
      { title: '机器学习与智能体系统', description: '关注机器学习、深度学习和强化学习，也在探索大语言模型与智能体的训练机制和策略优化。' },
      { title: '因果推断与研究方法', description: '关注如何识别变量之间的关系、建立可靠的统计证据，以及不同研究方法如何相互补充。' },
    ],
    learning: [
      { title: '统计基础', items: ['数理统计', '应用回归分析', '精算模型', '矩阵与线性代数基础'] },
      {
        title: '机器学习与强化学习',
        items: ['机器学习与深度学习', '强化学习基础', 'PPO、GRPO 等策略优化方法', '智能体强化学习中的奖励、优势估计与信用分配'],
      },
      { title: '研究与学术阅读', items: ['学术论文阅读', '数学推导与方法复现', '研究问题识别', '跨领域方法比较'] },
    ],
    stack: [
      { title: '编程与实验', items: ['Python', 'PyTorch'] },
      { title: '数学写作', items: ['LaTeX', 'Markdown'] },
      { title: '开发与发布', items: ['Git', 'GitHub', 'Astro', 'TypeScript'], description: '这个网站使用 Astro 和 TypeScript 搭建。' },
    ],
    timeline: [
      { date: '2026', title: '学术学习', event: '持续学习应用回归分析、精算模型和统计建模，并补充机器学习、深度学习与强化学习基础。' },
      { date: '2026', title: '建立个人知识档案', event: '建立个人数字杂志，将课程学习、论文阅读和阶段性思考整理成可以长期维护的知识档案。' },
    ],
  },
  en: {
    bio: [
      'I’m interested in statistics, data analysis, and intelligent systems. I like to start with the mathematics and assumptions behind a model, then follow the reasoning through to analyses and experiments I can reproduce.',
      'Much of my learning centers on statistical modeling, econometrics, machine learning, and reinforcement learning. Studying course material, reading papers, and running experiments help me understand why methods work and when they apply. I’m curious about what different fields can learn from how each approaches similar problems.',
      'This site is my personal knowledge archive. It’s where I keep study notes, record what I take from papers, and revisit how my thinking develops as I work through a problem.',
    ],
    interests: [
      { title: 'Statistical Modeling & Econometrics', description: 'Regression, distributional modeling, and prediction, with an interest in quantifying uncertainty and drawing statistical conclusions.' },
      { title: 'Machine Learning & Agent Systems', description: 'Machine learning, deep learning, and reinforcement learning, especially how language models and agents are trained and how their policies are optimized.' },
      { title: 'Causal Inference & Research Methodology', description: 'How we identify relationships between variables, build reliable statistical evidence, and combine insights from different methods.' },
    ],
    learning: [
      { title: 'Statistical Foundations', items: ['Mathematical statistics', 'Applied regression', 'Actuarial models', 'Matrices and linear algebra'] },
      {
        title: 'Machine Learning & Reinforcement Learning',
        items: ['Machine learning and deep learning', 'Reinforcement learning fundamentals', 'Policy optimization with PPO and GRPO', 'Rewards, advantage estimation, and credit assignment in agent RL'],
      },
      { title: 'Research & Academic Reading', items: ['Reading research papers', 'Deriving and reproducing methods', 'Identifying research questions', 'Comparing methods across fields'] },
    ],
    stack: [
      { title: 'Programming & Experiments', items: ['Python', 'PyTorch'] },
      { title: 'Mathematical Writing', items: ['LaTeX', 'Markdown'] },
      { title: 'Development & Publishing', items: ['Git', 'GitHub', 'Astro', 'TypeScript'], description: 'I use Astro and TypeScript for this site.' },
    ],
    timeline: [
      { date: '2026', title: 'Academic Learning', event: 'Continued studying applied regression, actuarial models, and statistical modeling while building a foundation in machine learning, deep learning, and reinforcement learning.' },
      { date: '2026', title: 'Personal Knowledge Archive', event: 'Started this digital magazine as a place to keep notes from coursework, paper reading, and reflections I can return to over time.' },
    ],
  },
};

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
  profile,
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
