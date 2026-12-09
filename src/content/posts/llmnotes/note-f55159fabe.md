---
title: 绪论
published: 2026-12-09
path: /llmnotes/note-f55159fabe/
---

这一章粗略的讲了编译系统的整体框架，大概讲解了各个部分在做些什么。

## 编译系统的结构

引入例子

![Pasted image 20250317203439.png](/llmnotes-assets/60e62e1779f7bc3a2a976310c26e0770da7296c405fccfd49022419aafd004b5.png)

左下角是语义分析图，各种语言都能使用这个图，切换成中文还是日文意义仍然不变，与编译过程很类似。

编译系统的结构如下
![Pasted image 20250317203519.png](/llmnotes-assets/17d277f997dea776e3ce2f19d299c4a25f7cb01e42ade05184f9fd43504416dc.png)

实现过程中，多个阶段可能会被组合在一起，比如有些部分同时实现了

Ps

- 解释器不翻译源代码，直接通过源代码和输入就能进行输出。
- 而编译器把源代码翻译成目标代码，让目标代码进行输入输出
- 编译器快，解释器纠错强

## 词法分析

词法分析的主要任务

- 从左向右逐行扫描源程序的字符，识别出各个单词，确定单词的类型，将识别出的单词转换成统一的*机内表示*--**词法单元(token)形式**

![Pasted image 20250317203636.png](/llmnotes-assets/95124a4c1d6b8f11b2b62596f71ce0be53bb7be768d71c8c6913e18553f27a7f.png)

其中：

- token的属性值可选，可以为空
- 标识符：开放的集合，取名显然不能事先枚举，但是类型相同，用同一个码存储
- 常量：同理，然而常量不同种别的类型不同，每种类型用一个码

例子：
![Pasted image 20250317203909.png](/llmnotes-assets/3925f13889d86d6dd80a25d59860dd681149b12587fcfaefbb2c99fe483f62c7.png)

- 一词一码的类型只要存放种别码就足够辨认，第二个分量放为空；
- 多词一码的类型种别码处放类型（IDN,CONST）等，第二个分量（属性值）放值

这一列大小字母是**宏定义**

提供一些链接供复习(不记得为啥当时收藏这些)
[编译原理学习笔记-3：词法分析(一)基本过程、正规式和有限自动机-腾讯云开发者社区-腾讯云](https://cloud.tencent.com/developer/article/1613187)

[笔记 | 编译原理L2：词法分析（lexical analysis）-CSDN博客](https://blog.csdn.net/qq_42769760/article/details/138038092)

## 语法分析概述

语法分析器(parser)从词法分析器输出的token序列中识别出各类短语，并构造语法分析树
（parse tree）

![Pasted image 20250317204120.png](/llmnotes-assets/4d20260355d1343eaae3f9b1b10250a98bb9b01b3226d544ba14bd4e737a7316.png)

举两个例子

![Pasted image 20250317204220.png](/llmnotes-assets/265ce778016e534e07b48743f01f5b90bdb4e4278e617f2a1b1b31dd2b2ea6e1.png)

![Pasted image 20250317204244.png](/llmnotes-assets/fcec1432fe1179b9bd03927419ec44e2556101dfc72c1203ae98f96c4ae13e68.png)

其中：

- \<D>：declaration声明语句
- \<T>:   type类型
- id : 标识符
- \<IDS>:identify sequence标识符序列

## 语义分析

语义分析的主要任务：

- 收集标识符的属性信息
  - 种属(kind)
  - 类型(Type)
  - 存储位置,长度
  - 值
  - 作用域
  - 参数和返回值信息

图中第一列空白填初始地址。

![Pasted image 20250317204412.png](/llmnotes-assets/e087ea7a22302b864ab191db25e89d70ed423bdceca613276a0022c695dcf234.png)

符号表有什么作用？
![Pasted image 20250317204627.png](/llmnotes-assets/11f418ddda5ac0c364bd76f3f44035c1b8a99366811866c3aaa81c767efb5088.png)

还有**语义检查**的主要任务

![Pasted image 20250317204712.png](/llmnotes-assets/ac0cbb88daf7295b2cc6312a30cccaffad55c861b2a4c67e5d395a44fc6dc028.png)

## 中间代码生成和编译器后端

常用的中间表示形式是**三地址码(Three-address Code)**
![Pasted image 20250317204824.png](/llmnotes-assets/2b8e1502bfb82951056d3a50d21a570a3edf17a83221938f6adcbdb22fdc27b1.png)

下面是三地址指令的内容。
![Pasted image 20250317204850.png](/llmnotes-assets/3de51a630acdf92d7477974206e2c4b71e2d05d202d4a6376f2b67e150a803d9.png)

表示有多种。
![Pasted image 20250317204926.png](/llmnotes-assets/7b823a08b97571b9108bc7dbdf0319b2a333a8e1586e11b7bc6928bb752511d1.png)

四元式表示如下
![Pasted image 20250317204940.png](/llmnotes-assets/d261809d55d3364e8672d48e4cdfdfd09a1d4db0a3a09562b611e0197fcb338c.png)

这些是概念，看以下的实例就明白了，三地址指令无非是对一段程序的翻译（存储）方法之一。

***

![Pasted image 20250317205011.png](/llmnotes-assets/b12fd14edd9a6bea1d8320f782c1a8b187e04a2139f9df612a5d862df1473dfd.png)

前面的数字：指令的编号

细节: j -> jump即跳转

第四个位置存地址，如果成功就跳转到该指令，不成功就竖着向下走

总之，一段程序->一连串三地址指令
(有点像汇编)

未来会讲怎么从语法树过渡到中间代码。

***

![Pasted image 20250317205229.png](/llmnotes-assets/cceac08d8d7b8b6f35a2eef306bf04d9f33ae623e19836b5633e91da77011625.png)

目标代码生成器：接受我们上面生成的指令，映射到目标语言中

***

![Pasted image 20250317205249.png](/llmnotes-assets/ee3f5f02dab2945ae2a593070dd7b0179bc0ea581555f33025c0d471b9a73303.png)

两个优化器：前者优化中间代码，后者优化机器代码
