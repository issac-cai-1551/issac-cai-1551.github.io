---
path: "/自定义样式/"
title: "自定义样式"
published: 2026-08-07
---

好的，接下来让我们来定制这个博客样式吧，这绝对是最麻烦的。

以下是整个博客的结构，及其麻烦。

```c
minimal-mistakes
├── _sass
|  └── minimal-mistakes
|     ├── vendor               # vendor SCSS partials
|     |   ├── breakpoint       # media query mixins
|     |   ├── magnific-popup   # Magnific Popup lightbox
|     |   └── susy             # Susy grid system
|     ├── _animations.scss     # animations
|     ├── _archive.scss        # archives (list, grid, feature views)
|     ├── _base.scss           # base HTML elements
|     ├── _buttons.scss        # buttons
|     ├── _footer.scss         # footer
|     ├── _masthead.scss       # masthead
|     ├── _mixins.scss         # mixins (em function, clearfix)
|     ├── _navigation.scss     # nav links (breadcrumb, priority+, toc, pagination, etc.)
|     ├── _notices.scss        # notices
|     ├── _page.scss           # pages
|     ├── _print.scss          # print styles
|     ├── _reset.scss          # reset
|     ├── _sidebar.scss        # sidebar
|     ├── _syntax.scss         # syntax highlighting
|     ├── _tables.scss         # tables
|     ├── _utilities.scss      # utility classes (text/image alignment)
|     └── _variables.scss      # theme defaults (fonts, colors, etc.)
├── assets
|  ├── css
|  |  └── main.scss            # main stylesheet, loads SCSS partials in _sass

```

实际上上面还不全，minimal_mistakes文件夹还有个叫做**skins的文件夹**，底下控制所有内容的颜色。

## 修改方法

我们可以直接在main.scss里面修改，只要在@Import之前加入相关代码即可，例如这个可以让链接颜色全部变成红色的：
![alt text](/自定义样式/image.png)

> 既然如此，后面所有的在@charset和@import之间的内容，都是我们自己添加的而非自带的。

效果非常地亮眼，主页全变红了。这个是什么原理呢？不是CSS的"后面覆盖前面",因为这里情况是反过来的。这是scss的变量赋值机制，前面的声明是给后面import中的变量赋值，而我们可以找到原来的这个变量的位置。注意`!default`，含义是：
- 如果该变量有赋值，就用这个变量的值；否则按默认值处理

这也就是我们这样操作的原因。
![alt text](/自定义样式/image-1.png)

如果没有变量，我们要修改CSS的话，就加在@import后面即可，例如我们可以通过这样的方法修改文字大小：
![alt text](/自定义样式/image-2.png)

这样就没有必要非去动原scss了, 直接在main.scss后面加。

那么这些类名怎么知道呢？可以阅读原代码，也可以在界面用检查直接看

> 实际上，jekyll官方推荐的是用一个custom.scss文件装这些自定义代码，再导入到main.scss中。我已经准备好了这个文件，等到真的需要的时候再来搬运。

## skins

这个文件夹就是各个主题的颜色配色。

例如，dark、air这些主题的配色。可以在原来的地方修改，也可以在main里面写，我个人感觉main里面写比较好，因为大部分都设置为了!default的效果。改掉源文件的话就不知道原来的效果了。而在main里面随便改反正可以删掉，

## vendor

这个目前不知道干嘛用的文件夹，似乎提供了一组函数工具

## 其余部分

接下来的部分可谓是最丰富的，直接涉及到十几组scss文件。

它们的各自作用可以通过minimal_mistakes.scss这个总览的scss进行理解。

如下：
```c
/* Copyright comment */
@import "minimal-mistakes/copyright";

/* Variables */
@import "minimal-mistakes/variables";

/* Mixins and functions */
@import "minimal-mistakes/vendor/breakpoint/breakpoint";
@include breakpoint-set("to ems", true);
@import "minimal-mistakes/vendor/magnific-popup/magnific-popup"; // Magnific Popup
@import "minimal-mistakes/vendor/susy/susy";
@import "minimal-mistakes/mixins";

/* Core CSS */
@import "minimal-mistakes/reset";
@import "minimal-mistakes/base";
@import "minimal-mistakes/forms";
@import "minimal-mistakes/tables";
@import "minimal-mistakes/animations";

/* Components */
@import "minimal-mistakes/buttons";
@import "minimal-mistakes/notices";
@import "minimal-mistakes/masthead";
@import "minimal-mistakes/navigation";
@import "minimal-mistakes/footer";
@import "minimal-mistakes/search";
@import "minimal-mistakes/syntax";

/* Utility classes */
@import "minimal-mistakes/utilities";

/* Layout specific */
@import "minimal-mistakes/page";
@import "minimal-mistakes/archive";
@import "minimal-mistakes/sidebar";
@import "minimal-mistakes/print";

```

### copy_right

只包含一个注释介绍，说明版权的内容，不需要理会。

### 全局配置

下面的都是管全局配置的代码。

#### _variables

这里放了所有的可定制代码(变量)，包含字体大小、颜色主题、断点、间距等。

我们之前的link-color就是从这里修改的！

#### _mixins

这是一个工具箱，包括可以复用的函数(以@function或者@mixin开头)

其他的scss文件可以通过@include或者@extend来引用它们

#### _resets

这是 CSS 重置/Normalize，用于抹平不同浏览器默认样式的差异，为后续样式建立统一的基础。

它会重置边距、设置 box-sizing 等。

### 核心布局与骨架

#### _base

定义了最基础、最通用的 HTML 元素样式，如 html、body、标题（h1~h6）、段落、链接（a）、引用（blockquote）等，是网站样式的“地基”。

#### _layout

（注：你的文件里没有，但通常包含）：定义了页面的一级布局结构，如 #main 容器、内容区与侧边栏的关系等。你的 _page.scss 中其实包含了部分布局逻辑。

#### _masthead

控制网站顶部的导航栏（页眉），包括站点标题、Logo、主菜单（greedy-nav，即自适应折叠菜单）的样式。

#### _footer

控制网站底部的页脚，包括版权信息、社交关注链接等。

### 页面与内容组件

#### _page

这是文章和页面的核心样式，包括正文内容（h2 下边框、段落缩进）、文章头图（page__hero）、分享按钮、元数据（日期、分类）、评论区域、相关文章推荐等。

#### _archive

控制归档页、列表页和卡片网格的样式，包括博客主页的文章列表、网格视图（grid__item）、特色内容（feature__item）等。

#### _sidebar

控制侧边栏的样式，包括作者头像、个人简介、社交链接的展开菜单，以及右侧的目录（toc）区域。

### UI组件与功能模块

#### _button

定义了所有按钮的样式，包括不同颜色（主要、成功、危险等）、不同尺寸，以及悬停效果。

#### _forms

控制表单元素（输入框、下拉菜单、单选框/复选框）的样式，包括聚焦状态和禁用状态。

#### _navigation

包含多种导航元素，如面包屑（breadcrumbs）、分页（pagination）、以及页面内的文章目录（toc）。

#### _notice

定义了提示框（notice）的样式，包括默认、信息、警告、成功、危险等不同类别的彩色提示块（也支持 Markdown 的 alert 语法）

#### _tables

控制表格的样式，包括表头、边框和斑马纹。

### 功能与增强

#### _search

控制搜索功能的样式，包括搜索框、搜索结果列表，以及与 Algolia（如果使用）的集成样式。

#### _syntax

这是代码高亮的样式表，定义了代码块和行号的配色方案（基于 Base16 主题）。

#### _animation

页面加载时的淡入动画，被应用在 _page.scss 和 _masthead.scss 等文件中。

#### _utilities

包含一些实用工具类，比如文字对齐、图片浮动、隐藏元素（辅助阅读器用）、以及“复制代码块到剪贴板”的功能样式。

#### _print

专门为打印页面优化的样式，会在你打印网页时生效，隐藏不必要的元素（如导航、侧边栏），优化字体和布局。
