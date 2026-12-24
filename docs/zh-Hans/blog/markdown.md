---
title: 一篇文章里的 Markdown
description: 标题、列表、提示框、代码、表格、图片和脚注，都在一篇文章里，还能看到它的 Markdown。
date: 2026-12-24
---

这整篇文章就是一个 Markdown 文件。把上面的“页面”切换到“Markdown”就能看到它。复制一份，换成你自己的文字。

## 文字

文字可以是**粗体**、*斜体*、***又粗又斜***、~~删掉的~~，也可以是 `code`。[链接](../guide/text.html)有下划线。脚注[^1]把补充说明放到一边，不打断正文。

Markdown 没有符号的地方，就写 HTML：<mark>标记</mark>、<ins>新增</ins>、H<sub>2</sub>O、10<sup>3</sup>、<abbr title="Cascading Style Sheets">CSS</abbr>，还有 <kbd><kbd>Ctrl</kbd>+<kbd>C</kbd></kbd> 这样的按键。<small>小字是灰色的。</small>

### 小一级的标题

多一个 `#`，标题就小一级。在这里字号不变，只是前面多一个符号。

---

分隔线后面，是另一件事。

## 列表

- 面包
- 奶酪
  - 一块软的
  - 一块硬的
- 苹果

1. 把面包切开。
2. 夹上东西：
   1. 先放奶酪，
   2. 再放切成薄片的苹果。
3. 吃掉。

### 任务

- [x] 写完文章
- [x] 读出声来听一遍
- [ ] 在手机上看看
- [ ] 发布

## 引用

> Markdown 的语法，设计时最重要的目标就是尽可能好读。
>
> <small>John Gruber，[Markdown](https://daringfireball.net/projects/markdown/)</small>

## 提示框

> [!NOTE]
> 提示框就是一段引用，第一行写 `[!NOTE]` 这样的词。

> [!TIP]
> 一共有五种，每种有自己的颜色。

> [!IMPORTANT]
> 不是每个工具都支持。要加什么，见 [Markdown 工具](../guide/text.html#tools)。

> [!WARNING]
> 一篇文章里放得太多，就一个也没人看了。

> [!CAUTION]
> 红色的留给无法撤销的事。

## 代码

放在两行反引号之间，每行三个。第一行的三个后面，可以写上语言的名字。

```js
const row = (name, size) =>
  name.padEnd(12) + size.padStart(6);

console.log(row("ki.css", "7 KB"));
console.log(row("fonts", "193 KB"));
```

## 表格

第二行里的冒号决定一列怎样对齐：`:---:` 是居中，`---:` 是靠右，数字适合靠右。

| 行星   | 光环 | 直径（km） |
| ------ | :--: | ---------: |
| 地球   | 没有 |     12,756 |
| 土星   |  有  |    120,536 |
| 海王星 |  有  |     49,528 |

## 图片

![WILL FIT，每个字母都在一样宽的格子里。](../assets/cells.svg)

带说明的图片要用 HTML：

<figure>
  <img src="../assets/docs-layout.svg" width="600" height="240" alt="三个并排的方框：一个窄的，一个宽的，又一个窄的。">
  <figcaption>文档里的一个页面：菜单、正文、目录。</figcaption>
</figure>

## 折叠块

<details>
<summary>这里面也能写 Markdown 吗？</summary>

能，先空一行：

- **粗体**
- 一个[链接](../guide/blocks.html#details)

</details>

[^1]: 脚注在这里，点箭头可以回到正文。
