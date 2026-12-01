---
title: "关于Minimal Mistakes博客的使用"
date: "2026-08-06"
path: "/技术/测试/"
description: "介绍一系列在部署时涉及的问题"
categories: ["技术"]
tags: ["Jekyll","Minimal Mistakes"]
cover: "/assets/images/OIP.jpg"
---

原教程(Quick Start)全英文且过于详细，我只介绍一些本博客使用的基础内容

## Front Matter

这个词指的是文件开头的用于识别的一系列文字格式，例如，这个页面的文件开头如下
```c
---
title: "关于Minimal Mistakes博客的使用"
date: 2026-08-06
categories:
  - 技术
tags:
  - Jekyll
  - Minimal Mistakes
author_profile: true
header: {image : /assets/images/OIP.jpg}
toc : true
comments : true
share : true
excerpt : "介绍一系列在部署时涉及的问题"
---
```

从上到下介绍一下：
- title 标题
- date 日期
- categories 标签, 注意这个影响到路径的渲染，在这个主题中我们的博客路径渲染在/category/title下面
- tags 目前还没有研究
- author_profile 侧边栏是否显示读者信息
- header 文章开头图片
- toc 控制是否生成文章目录(也就是电梯导航)
- comments 评论
- share 转发
- excerpt 概要

在minimal mistakes主题中，`_posts`文件夹下的内容会自动渲染成单条博客，但是，要求标题名采用"YYYY-MM-DD-title.md"的格式

实际上，底层是什么实现的呢？
- 当jekyll想要构建网站的时候，它会**遍历博客文件夹下所有的md文件**(因此放哪都可以)，如果识别到开头有"Front Matter"这个结构(由三条横线包围的部分)，Jekyll就会认为“这是一个需要渲染的网页”，然后把它渲染成真正的页面！

## 路由

网址域名后面的部分，在网站技术里叫 URL 路径（Path） 或 路由（Routing）。

**路由**指的是源文件在硬盘上的路径，是如何映射到最终网站 URL 地址的。

例如，我们的navigator栏的跳转，就是通过navigation.yml的指定实现的。

Jekyll 处理路由的核心逻辑是：**URL 的路径结构，由源文件在项目中的相对路径决定**（除非你用 permalink 覆盖）。

1. 普通文件夹（包含 HTML 或 Markdown 文件）：
如果你在根目录下创建一个文件夹，比如 projects/，并在里面放一个 index.md 文件，那么生成的 URL 就是 `https://你的域名/projects/`。
如果你放的是 about.md，则生成 `https://你的域名/projects/about.html`（或者如果启用漂亮链接，变成 /projects/about/）。

2. _posts 文件夹（博客文章）：
这个文件夹比较特殊。里面的文章会自动按照 /:categories/:year/:month/:day/:title/ 的格式生成路由（具体格式取决于你的 _config.yml 配置）。

Jekyll 规定，以下划线 _ 开头的顶层文件夹，默认不会被复制到生成的 _site 目录中，因此它们不会产生任何可访问的 URL。

- _includes：存放代码片段（如页眉、页脚），仅供引用，不会生成页面。

- _layouts：存放页面布局模板，仅供套用，不会生成页面。

- _data：存放 YAML/JSON 数据文件，仅供调用，不会生成页面。

- _site：这是 Jekyll 最终的输出目录（也就是你上传到服务器的文件），它本身就是生成的结果，而不是源文件，当然不会反向生成 URL。

![alt text](/技术/测试/image.png)

特别注意：在 Minimal Mistakes 主题中，你可能会看到 _pages/ 文件夹。这个文件夹虽然以下划线开头，但通常主题配置或插件（如 jekyll-paginate）会强制将其内容渲染输出，所以里面的 about.md 依然会生成 /about/ 路径。
> 然鹅，我的项目里确实有_pages, 这就是专门放置我们放自己写的界面的地方，例如about界面等

那permalink呢？它相当于一个外挂，无论文件在哪里，只要它的Front Matter里用permalink指定了文件，就一定会把它强制渲染到对应的地方，无视自己现在的路径！

例如：permalink:hello，一定会把md文件对象渲染到域名/hello/底下

### _site是终点

像 assets/（存放 CSS、JS、图片）、images/ 这类文件夹，Jekyll 会原封不动地复制它们到 _site 目录。

它们生成的 URL 不是“网页路由”，而是“静态文件路径”。

例如：assets/css/main.css 会被复制到 _site/assets/css/main.css

你通过 `https://你的域名/assets/css/main.css` 可以直接访问到这个文件，但它不会自动生成一个名为 /assets/ 的 HTML 网页。

我们现在可以看看_site里面的内容了：

_site 是 Jekyll 的最终输出目录，也就是你网站的“成品”或“编译结果”。

- **扫描与读取**

Jekyll 启动后，会扫描项目根目录下的所有文件（除了被 exclude 忽略的），读取每个文件的内容。

- **渲染与转换**

这是最核心的一步。Jekyll 会执行以下操作：

解析 Markdown 文件（.md）并将其转换为 HTML。

执行所有的 Liquid 模板代码，把数据（来自 _data）、布局（来自 _layouts）和代码片段（来自 _includes）填充进去。

根据 Front Matter 中的 layout 设置，将内容套入对应的母版页。

- **写入与输出**

处理完成后，Jekyll 将生成的所有最终文件（.html、.css、.js、图片等）完整地写入 _site 文件夹，并完美地复制源文件的目录结构。

所以_Site文件夹无非就是最终的生成结果，里面有的东西就有，没有的东西就没有。

而Front Matter也只是我们编程时容易看的东西，实际上对permalink的处理，就是真的创造一个对应的文件夹把对应md文件放进去，这就是permalink的原理。

## layout

官方文档给出了一系列layout类型，是Front Matter里的一个参数。

大概有下面这些：
- single（标准单页布局）

  - 用途：最通用的布局，适合绝大多数普通博客文章或独立页面（如“关于我”）。

  - 特点：支持左侧作者信息栏、文章目录（TOC）、顶部大图（Header Image）、评论区以及页脚的相关文章推荐。

- home（首页布局）

  - 用途：专门用于博客首页（通常是根目录下的 index.html）。

  - 特点：自动集成文章列表，并完美支持前面提到的 Paginate（分页） 功能。

- archive（归档/列表布局）

  - 用途：用于展示文章列表或分类归档。

  - 特点：会自动将文章按网格（Grid）或列表（List）的形式排版输出。


接下来是专门用于“索引/汇总”的布局。

如果你想让读者按“分类”、“标签”或“年份”来查找文章，可以使用这些预设的汇总布局：

- categories（分类汇总页）

  - 根据你在文章中写的 categories 标签，自动按分类聚合所有文章。

- tags（标签汇总页）

  - 自动将所有文章按 tags 标签进行聚合显示。

- posts（全量文章归档）

  - 按时间倒序展示所有已发布的文章。

- collection（自定义集合列表）

  - 用于展示你自己定义的 Collection（例如作品集 _portfolio）里的项目。

这是增强视觉的特殊布局

- splash（欢迎页/落地页布局）

  - 用途：适合做项目首页、产品介绍页（比如你的 App 宣传页）或个人主页。

  - 特点：不带侧边栏，页面极简且气派，通常配合 feature_row（多栏特性展示模块）使用，用来展示产品特点或引导按钮。

- compress（代码压缩布局）

  - 用途：这是一个特殊的核心布局，用来压缩生成的 HTML 代码以提高加载速度（通常不需要手动给文章设置，系统底层会自动调用）。
