---
title: Markdown 语法示例
tags:
  - markdown
  - 示例
createTime: 2026/12/25 17:32:01
permalink: /blog/a6pjuraa/
---

## 二级标题

### 三级标题

#### 四级标题

##### 五级标题

###### 六级标题

## 分隔线

___

---

***

## 排版替换

开启 typographer 选项后可以看到替换效果。

(c) (C) (r) (R) (tm) (TM) +-

测试.. 测试... 测试..... 测试?..... 测试!....

!!!!!! ???? ,,  -- ---

“智能双引号” 和 ‘单引号’

## 强调

**这是加粗文字**

**这是加粗文字**

*这是斜体文字*

_这是斜体文字_

~~这是删除线~~

## 引用

> 引用可以嵌套……
>> ……只要在括号里连续多写几个大于号……
> > > ……或者在大于号之间留空格。

## 列表

无序列表

- 用 `+`、`-` 或 `*` 开头就能创建列表
- 缩进 2 个空格可以创建子列表：
  - 更换标记符号会开启新的列表：
    - 列表项一
    - 列表项二
    - 列表项三
- 非常简单！

有序列表

1. 第一项内容
2. 第二项内容
3. 第三项内容

4. 可以按顺序写数字……
5. ……也可以全部写成 `1.`

从指定数字开始编号：

1. 甲
1. 乙

## 代码

行内 `代码`

缩进代码

    // 一些注释
    代码第 1 行
    代码第 2 行
    代码第 3 行

围栏代码块

```
这里是一段示例文本……
```

语法高亮

``` js
let foo = function (bar) {
  return bar++
}

console.log(foo(5))
```

## 表格

| 选项   | 说明                                         |
| ------ | -------------------------------------------- |
| data   | 传给模板的数据文件路径                       |
| engine | 处理模板所用的引擎，默认使用 Handlebars      |
| ext    | 目标文件使用的扩展名                         |

右对齐列

| 选项   |                                         说明 |
| -----: | -------------------------------------------: |
|   data |                       传给模板的数据文件路径 |
| engine |      处理模板所用的引擎，默认使用 Handlebars |
|    ext |                         目标文件使用的扩展名 |

## 链接

[链接文字](http://dev.nodeca.com)

[带标题的链接](http://nodeca.github.io/pica/demo/ "标题文字！")

自动转换的链接 https://github.com/nodeca/pica （开启 linkify 后可见）

## 图片

![小黄人](https://octodex.github.com/images/minion.png)
![暴风兵猫](https://octodex.github.com/images/stormtroopocat.jpg "暴风兵猫")

和链接一样，图片也有引用式写法

![替代文字][id]

在文末用一条引用定义图片地址：

[id]: https://octodex.github.com/images/dojocat.jpg  "道场猫"

## 插件

`markdown-it` 的杀手级特性是高效支持各种
[语法插件](https://www.npmjs.org/browse/keyword/markdown-it-plugin)。

### [表情符号](https://github.com/markdown-it/markdown-it-emoji)

> 经典写法：:wink: :cry: :laughing: :yum:
>
> 快捷写法（颜文字）：:-) :-( 8-) ;)

查看[如何自定义输出](https://github.com/markdown-it/markdown-it-emoji#change-output)（配合 twemoji）。

### [下标](https://github.com/markdown-it/markdown-it-sub) / [上标](https://github.com/markdown-it/markdown-it-sup)

- 19^th^
- H~2~O

### [\<ins>](https://github.com/markdown-it/markdown-it-ins)

++插入的文字++

### [\<mark>](https://github.com/markdown-it/markdown-it-mark)

==标记的文字==

### [脚注](https://github.com/markdown-it/markdown-it-footnote)

脚注 1 链接[^first]。

脚注 2 链接[^second]。

行内脚注^[行内脚注的内容]定义。

重复引用脚注[^second]。

[^first]: 脚注**可以包含标记语法**

    也可以包含多个段落。

[^second]: 脚注文字。

### [定义列表](https://github.com/markdown-it/markdown-it-deflist)

术语一

:   定义一
以及懒续行。

带*行内标记*的术语二

:   定义二

        { 一些代码，属于定义二 }

    定义二的第三段。

_紧凑写法：_

术语一
  ~ 定义一

术语二
  ~ 定义二 a
  ~ 定义二 b

### [缩写](https://github.com/markdown-it/markdown-it-abbr)

这是一个 HTML 缩写示例。

它会把 “HTML” 转换成完整名称，但不会破坏 “xxxHTMLyyy” 这种部分匹配。

*[HTML]: 超文本标记语言

### [自定义容器](https://mdit-plugins.github.io/container.html)

::: warning
*前方高能*
:::
