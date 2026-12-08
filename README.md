# 个人数字杂志与知识档案

一个基于 Astro 的静态双语网站，收纳学习笔记、科研项目和写作手记。简体中文位于 `/`，英文位于 `/en/`。内容以 Markdown 或 MDX 保存在仓库中，生产构建会生成页面和 Pagefind 搜索索引。

## 本地运行

使用 Node.js 24（见 `.nvmrc`），并在项目目录执行：

```sh
npm install
npm run dev
```

开发服务器默认地址为 `http://localhost:4321/`。完整验证请执行：

```sh
npm run check
npm run build
npm run preview
```

用预览服务器验证 Pagefind。`npm run dev` 用于编辑预览，搜索索引由 `npm run build` 生成至 `dist/pagefind/`。终端会显示实际预览地址。配置了仓库子路径时，在该路径下预览，例如 `http://localhost:4321/my-archive/`。

## 目录结构

```text
.github/workflows/deploy.yml  GitHub Pages 自动部署
public/                      Favicon 与可按原路径引用的静态媒体
src/
  assets/                    本地图片，由 Astro 优化
  config/site.ts             品牌、个人资料、链接与部署配置
  content.config.ts          各内容集合的字段校验
  content/
    notes/                   学习笔记（中文 / 英文）
    projects/                科研项目（中文 / 英文）
    journal/                 写作手记（中文 / 英文）
  components/                封面与内容卡片
  layouts/                   共用页头、页脚、主题与 SEO
  lib/                       路由、翻译、分类、内容关联与 RSS
  pages/                     静态路由入口及 Feed
  scripts/                   搜索和阅读交互
  styles/                    主题变量与响应式排版
  views/                     各栏目与内容详情页
```

## 首次配置

在 [`src/config/site.ts`](src/config/site.ts) 填写以下内容：

| 字段 | 要填写的内容 |
| --- | --- |
| `name` | 个人姓名或昵称，替换 `YOUR_NAME` |
| `names`、`descriptions`、`taglines` | 中英文站点名称、简介和标语 |
| `githubUsername`、`githubRepository` | GitHub 用户名和仓库名 |
| `githubRepositoryUrl` | 可选。适合指定组织仓库或覆盖自动生成的地址 |
| `email`、`socialLinks` | 对外公开的邮箱与社交链接 |
| `profile`、`exploring` | 两种语言的个人简介、研究兴趣、学习方向、技术栈、经历和首页探索方向 |
| `url`、`basePath` | 通常保持空字符串和 `null`，由 GitHub Pages 自动提供。手动指定时，`url` 只填写域名，`basePath` 填 `/` 或 `/仓库名` |

初始内容均标记为演示。可用自己的文件替换，也可将示例的 `draft` 改为 `true` 后保留为私有工作稿。站点和仓库适合存放可公开的资料。患者数据、未脱敏病历、密钥和未经授权的科研材料都应保存在仓库之外，草稿标记只控制网站构建输出。

## 新增内容

文件名决定详情页 URL 的最后一段，建议使用短横线分隔的小写英文，例如 `sampling-bias.md`。`zh/` 和 `en/` 子目录用于整理文件，`lang` 决定页面语言。把同一内容的两种语言设置为相同的 `translationKey`，文件名可以不同。缺少译文时，页面会提示，并将语言切换链接指向对应语言的栏目。

常用字段包括 `subtitle`、`updatedDate`、`draft`、`featured`、`sample`、`cover`、`related`、`references`。`featured: true` 会将文章纳入首页精选候选，每种语言的每个栏目展示最近更新的一篇。`draft: true` 的条目从站点、搜索索引和 RSS 中排除。`sample: true` 会显示演示标记。

分类和标签使用短横线分隔的英文键值。新增键值会生成档案页，可以在 `src/lib/taxonomy.ts` 补充双语标签。文章封面可填写 `cover: { src: /media/my-cover.webp, alt: 封面的文字描述 }`，并将图片放到 `public/media/`。正文图片也可用 Markdown 相对路径引用 `src/assets/` 中的资源。

使用 `related: [notes:conditional-probability]` 关联站内文章，前缀取 `notes`、`projects` 或 `journal`，冒号后写目标的 `translationKey`。`references` 和科研项目的 `links` 使用 `[{ label: 资源名称, url: https://example.com/ }]`。站内 Markdown 链接从站点根开始写，例如 `/en/notes/conditional-probability/`，构建时会自动加上 GitHub Pages 子路径。

### 中文笔记模板

将下例保存为 `src/content/notes/zh/sampling-bias.md`。正文章节从 `##` 开始，页面会自动生成标题和目录。完整的 KaTeX、Mermaid、表格、代码高亮和脚注示例见 [`conditional-probability.md`](src/content/notes/zh/conditional-probability.md)。

```markdown
---
title: 抽样偏差
subtitle: 记录一个可复查的抽样问题。
description: 用一个例子说明抽样框如何影响结论。
date: 2026-12-07
lang: zh-CN
translationKey: sampling-bias
category: statistics
tags: [inference]
draft: true
---

## 定义

写下概念、假设和一个例子。行内公式可以写成 $p = 0.5$。

## 例题

记录推导，再说明检查方法。
```

### 英文文章模板

将下例保存为 `src/content/journal/en/rereading-a-paper.md`。如果需要导入组件，可改用 `.mdx`。仓库中也有一篇可直接查看的 [英文 MDX 示例](src/content/journal/en/reading-into-writing.mdx)。

```markdown
---
title: Rereading a paper
subtitle: A method for recording open questions
description: A short essay on revisiting an argument after a first reading.
date: 2026-12-07
lang: en
translationKey: rereading-a-paper
category: technical-essays
tags: [reading, writing]
draft: true
---

## First reading

Record the question that prompted you to read the paper.

## Second reading

Describe which part of the argument you would revisit.
```

### 科研项目模板

将下例保存为 `src/content/projects/zh/my-research-project.md`。`status` 可选 `ongoing`、`completed`、`published` 和 `archived`。填入实际起始日期，`endDate` 可选。正文可按概览、研究问题、动机、方法、实验、结果、反思、资源组织，只为已有内容添加相应小节。

```markdown
---
title: 填写项目名称
description: 用一两句话说明研究问题和范围。
date: 2026-12-07
lang: zh-CN
translationKey: my-research-project
category: decision-science
tags: [modeling]
status: ongoing
startDate: 2026-12-07
related: [notes:conditional-probability]
draft: true
---

## 项目概览

写下项目范围。

## 研究问题

列出可检验的问题。

## 方法

说明准备采用的方法和评价方式。
```

完成内容后，将 `draft` 改为 `false`，运行构建，再用预览检查页面、链接和搜索结果。

## GitHub Pages 部署

1. 将工作区提交到你有权限的 GitHub 仓库的 `main` 分支。若仓库选择其他默认分支，请修改 `deploy.yml` 中的触发分支。
2. 在仓库的 **Settings → Pages → Build and deployment** 中将 **Source** 设为 **GitHub Actions**。
3. 推送一次提交，或在 **Actions → Deploy to GitHub Pages** 手动触发。部署任务会运行类型检查，构建页面与索引，上传 `dist` 并发布。部署地址显示在工作流的 `github-pages` 环境中。

用户站点仓库 `<用户名>.github.io` 部署到 `/`。普通仓库部署到 `/<仓库名>/`。CI 使用 Pages 返回的域名与路径。如果只有本地配置，`githubUsername` 与 `githubRepository` 也能推断地址。使用自定义域名时在 GitHub Pages 设置域名，或按需要在 `site.ts` 明确填写 `url` 和 `basePath`。没有配置真实账号时，本地构建使用 `example.com` 作为 SEO 占位域名。

可参考 [Astro 的 GitHub Pages 部署文档](https://docs.astro.build/en/guides/deploy/github/) 和 [GitHub Pages 自定义工作流文档](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)。
