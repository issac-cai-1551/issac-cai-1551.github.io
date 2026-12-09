# 个人网站

[博客](https://issac-cai-1551.github.io/) · [Astro Blog 备份](https://github.com/issac-cai-1551/issac-cai-1551.github.io/tree/backup/astro-blog-starter) · [Jekyll 备份](https://github.com/issac-cai-1551/issac-cai-1551.github.io/tree/backup/jekyll-2026-12-01)

本网站使用 Astro 和 [Fuwari](https://github.com/saicaca/fuwari)。

## 本地开发

使用 Node.js 24 和 pnpm 9.14.4。

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm dev
corepack pnpm check
corepack pnpm build
corepack pnpm preview
```

全文搜索索引在构建时生成。用 `corepack pnpm preview` 可以检查实际搜索结果。

## 写文章

Markdown 文章放在 `src/content/posts/`。必填字段是 `title` 和 `published`，发布日期用 `YYYY-MM-DD`。分类、标签、摘要和头图可选。也可以在浏览器里写作，见 [Pages CMS 使用指南](docs/pages-cms.md)。

新文章默认使用 `/posts/<文件名>/`。迁入的文章保留了原来的 `path`，改动这个值会更改公开链接。旧图片按原始公开路径放在 `public/`。主题设置在 `src/config.ts`。

## 部署

推送到 `master` 会触发 `.github/workflows/pages.yml`。仓库的 Pages 发布来源为 **GitHub Actions**。
