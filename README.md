# 个人网站

[博客](https://issac-cai-1551.github.io/) · [Jekyll 备份](https://github.com/issac-cai-1551/issac-cai-1551.github.io/tree/backup/jekyll-2026-12-01)

由于我实在不想用那那个Jekyll了，现在已经换成Astro模板了。

## 本地开发

使用 Node.js 24。

```sh
npm ci
npm run dev
npm run build
```

文章放在 `src/content/blog/` 里面，支持 Markdown 和 MDX。

每篇文章在 Markdown 开头设置 `title`、`date` 和 `path`。日期用带引号的 `YYYY-MM-DD`，路径以斜杠开头和结尾。

分类、标签、摘要和头图可选。

旧文章保留了上线前的路径，保持 `path` 即可维持旧链接。旧图片按原始公开路径保存在 `public/`，新文章也可以把图片与 Markdown 放在同一目录并相对引用。

## 部署

推送到 `master` 会触发 `.github/workflows/pages.yml`。也可在 Actions 手动运行 **Deploy Astro to GitHub Pages**。仓库的 Pages 发布来源为 **GitHub Actions**。
