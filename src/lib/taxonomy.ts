import type { Lang } from './i18n';

export const categories = {
  notes: ['statistics', 'actuarial-science', 'machine-learning', 'reinforcement-learning', 'mathematics'],
  research: [],
  journal: ['research-notes', 'paper-reviews', 'technical-essays', 'personal-essays'],
} as const;

export const statuses = ['ongoing', 'completed', 'published', 'archived'] as const;

const labels: Record<string, [string, string]> = {
  statistics: ['统计学', 'Statistics'], 'actuarial-science': ['精算学', 'Actuarial Science'],
  'machine-learning': ['机器学习', 'Machine Learning'], 'reinforcement-learning': ['强化学习', 'Reinforcement Learning'],
  mathematics: ['数学', 'Mathematics'], 'research-notes': ['研究札记', 'Research Notes'],
  'paper-reviews': ['论文阅读', 'Paper Reviews'], 'technical-essays': ['技术随笔', 'Technical Essays'],
  'personal-essays': ['个人随笔', 'Personal Essays'], 'decision-science': ['决策科学', 'Decision Science'],
  ongoing: ['进行中', 'Ongoing'], completed: ['已完成', 'Completed'], published: ['已发表', 'Published'], archived: ['已归档', 'Archived'],
  probability: ['概率', 'Probability'], inference: ['推断', 'Inference'], modeling: ['建模', 'Modeling'],
  reading: ['阅读', 'Reading'], writing: ['写作', 'Writing'], evaluation: ['评估', 'Evaluation'],
};

export function label(key: string, lang: Lang) {
  return labels[key]?.[lang === 'en' ? 1 : 0] ?? key.replaceAll('-', ' ');
}
