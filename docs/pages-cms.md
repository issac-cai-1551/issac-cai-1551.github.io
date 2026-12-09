# 用 Pages CMS 管理 Fuwari 博客

Pages CMS 在浏览器里编辑 `src/content/posts/` 中的 Markdown。配置文件是仓库根目录的 `.pages.yml`，网站继续由 GitHub Actions 发布到 GitHub Pages。

## 首次启用

1. 把本地的 `.pages.yml` 和 `src/content/config.ts` 提交并推送到博客仓库的 `master`。第一份文件定义编辑表单，第二份让 Astro 也能读取 CMS 保存的日期字符串。
2. 用你的 GitHub 账号登录 [Pages CMS](https://app.pagescms.org/)。在 GitHub 的安装页面选择 **Only select repositories**，选 `issac-cai-1551/issac-cai-1551.github.io` 并授权。
3. 回到 Pages CMS，打开该仓库，切到 `master`。点左侧的 **博客文章**，就能看到已有文章。 [Pages CMS 快速入门](https://pagescms.org/docs/quick-start/)

## 写作和管理

| 操作 | 用法 |
| --- | --- |
| 写新文章 | 点 **New entry**，填写标题、发布日期和正文。新文章的文件名会自动生成，创建时也可以手动填写，比如 `astro-notes.md`。 |
| 编辑已有文章 | 从列表打开文章，可修改标题、日期、摘要、分类、标签、封面和正文。正文可在 **Editor** 和 **Source** 间切换，写 Fuwari 专用语法时用 **Source** 模式。 |
| 插入图片 | 从封面或正文编辑器里选图或上传。新图片存到 `public/assets/images/`，正文里使用 `/assets/images/文件名`。 |
| 保存为草稿 | 勾选 **草稿** 再保存，Fuwari 的正式构建会跳过这篇文章。草稿文件仍会提交到 GitHub，公开仓库中的内容可以被别人看到。 |
| 发布或更新 | 取消 **草稿** 并保存。保存到 `master` 会产生 Git 提交，等 GitHub Actions 跑完即可在网站看到更新。 |
| 删除文章 | 在文章菜单选 **Delete**。部署后该文章会从网站移除。误删可以从 Git 历史恢复。 |

现有文章的 `path` 保存在原文件里，Pages CMS 保存时会保留这个字段。新文章默认使用 `/posts/文件名/`，发布后重命名文件会改变这类文章的链接。
