---
title: "插件"
date: "2026-08-06"
path: "/技术/测试2/"
categories: ["技术"]
tags: ["Jekyll","Minimal Mistakes"]
---

在这里讲一讲jekyll可以添加的各个插件。
如何添加插件呢？
- 文件夹下的Gemfile里面添加
- 与此同时，在_config的对应位置也加上名字即可

## jekyll-postfiles

这个是用来管理博客的一个插件。

使用这个插件后，可以创建一个文件夹来装博客，并且图片可以直接放在相应文件夹，这样就避免了每次添加图片都要放到/assets文件夹下的繁琐操作。

没有使用插件前：
```c
我的博客/
├── _posts/
│   └── 2026-08-06-my-article.md   <-- 文章在这里
└── assets/
    └── images/
        └── my-pic.png            <-- 图片被扔到了遥远的文件夹
```
麻烦到爆。

使用插件后，可以这样：
```c
我的博客/
└── _posts/
    └── 2026-08-06-my-article/    <-- 为这篇文章建个专属文件夹
        ├── index.md              <-- 文章正文
        ├── my-pic.png            <-- 图片跟文章挨在一起！
        └── demo.zip              <-- 相关的附件
```

极其简洁就是了。

## jekyll-admin

这是一个很牛逼的插件，相当于在本地有了一个文档编辑器。

在域名后加上/admin即可访问。

![操作界面](/技术/测试2/image.png)

这里就是我们的操作界面，可以对文档进行编辑(可以直接对文档乃至yml配置进行修改)，它是实时与本地文件对应的！

文档编辑上，感觉优于对着md文档干敲。

但是插入图片这方面好像不太行？因为不可以直接用粘贴(最好用的技巧)，所以感觉手感也不行了

另外，这个因为是本地的，所以github托管的那个云端的网址不能打开这个界面了。

## jekyll-feed

自动生成标准的Atom/Rss订阅源，并且输出在/feed.xml里。

点开看一下，长成这样

![feedxml的内容](/技术/测试2/image-1.png)

相当于把我们的文本转换成了xml格式的。

据说是让方便使用 Inoreader、Feedly 等 RSS 阅读器的读者订阅你的博客。

## jekyll-sitemap

和名字一样，生成一个叫sitemap.xml的文件

内容就是本域名下所有的子链接

![演示](/技术/测试2/image-2.png)

## jekyll-compose

就是快速生成post的一个插件，只要输入

```c
bundle exec jekyll post "标题名"
```

就可以根据模板快速生成了。

模板是放在_config.yml的最后的(当然是我新加的)，可以随便改，主要起到快速写Front Matter的作用而已。

可以用这个快速出md, 再放到文件夹里搭配postfiles.

注意：date和Title不需要写到模板里，会智能插入。
