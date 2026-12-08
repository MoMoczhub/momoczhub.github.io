import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { deployment } from './src/config/site.ts';

const { url, base } = deployment(
  process.env.GITHUB_REPOSITORY,
  process.env.PAGES_ORIGIN,
  process.env.PAGES_BASE_PATH,
);

function formatMarkdown() {
  return (tree, file) => {
    const chinese = file.data.astro?.frontmatter?.lang === 'zh-CN';
    function visit(node) {
      const props = node.properties ?? {};
      for (const key of ['href', 'src']) {
        const path = props[key];
        if (base !== '/' && typeof path === 'string' && /^\/(?!\/)/.test(path)
          && path !== base && !path.startsWith(`${base}/`)) {
          props[key] = `${base}${path}`;
        }
      }
      if (chinese && props.id === 'footnote-label') node.children = [{ type: 'text', value: '脚注' }];
      if (chinese && props.dataFootnoteBackref !== undefined) props.ariaLabel = '返回脚注引用处';
      node.children?.forEach(visit);
      if (node.tagName === 'table') {
        const table = { ...node };
        node.tagName = 'div';
        node.properties = { className: ['table-scroll'], tabIndex: 0, role: 'region', ariaLabel: chinese ? '数据表' : 'Data table' };
        node.children = [table];
      }
    }
    visit(tree);
  };
}

export default defineConfig({
  site: url,
  base,
  output: 'static',
  trailingSlash: 'always',
  integrations: [mdx(), sitemap({ filter: (page) => !/\/(search|404)\/?$/.test(page) })],
  markdown: {
    syntaxHighlight: { type: 'shiki', excludeLangs: ['math', 'mermaid'] },
    shikiConfig: { theme: 'github-dark' },
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex, formatMarkdown],
    }),
  },
});
