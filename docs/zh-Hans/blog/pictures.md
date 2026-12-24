---
title: 深色浅色都好看的图片
description: 怎样画一张 SVG，放在浅色和深色的页面上都合适。一篇有图片和代码的文章。
date: 2026-12-22
---

白底的图片，就像黑屋子里的一盏灯。这一张没有背景，所以两边都合适：

![WILL FIT，每个字母都在一样宽的格子里。](../assets/cells.svg)

它是一张 SVG，也就是用文本写出来的图。不需要画图软件，有个编辑器就行。

## 两边都能用的灰色

不要背景，用中间的灰色来画。`#888` 和白色、和黑色的对比度都超过 3:1，画线足够了。

```svg
<svg xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 600 240" width="600" height="240"
  fill="none" stroke="#888" stroke-width="2">
  <rect x="1" y="1" width="118" height="238"/>
  <rect x="141" y="1" width="318" height="238"/>
  <rect x="481" y="1" width="118" height="238"/>
</svg>
```

三个方框，就是一个页面的布局。再加几条线代表文字，就成了这样：

<figure>
  <img src="../assets/docs-layout.svg" width="600" height="240" alt="三个并排的方框：一个窄的，一个宽的，又一个窄的。">
  <figcaption>我们文档的一个页面，用三个长方形画成。</figcaption>
</figure>

## 和文字一样的颜色

SVG 也可以直接写在页面里，不放在单独的文件里。这时 `currentColor` 就是周围文字的颜色，深色浅色都跟着变：

```html
<svg viewBox="0 0 240 48" width="240" height="48"
  fill="none" stroke="currentColor" stroke-width="2"
  role="img" aria-label="一条波浪线。">
  <path d="M0 24q20-40 40 0t40 0t40 0t40 0t40 0t40 0"/>
</svg>
```

<figure>
  <svg viewBox="0 0 240 48" width="240" height="48" fill="none" stroke="currentColor" stroke-width="2" role="img" aria-label="一条波浪线。">
    <path d="M0 24q20-40 40 0t40 0t40 0t40 0t40 0t40 0"/>
  </svg>
</figure>

## 照片和截图

照片保持原样就好。截图就截两张，让浏览器来选：

```html
<picture>
  <source media="(prefers-color-scheme: dark)"
    srcset="dark.png">
  <img src="light.png" width="640" height="400"
    alt="ki.css 的首页。">
</picture>
```

不管哪一种，都要在 `alt` 里说清楚图上有什么。写上 `width` 和 `height`，加载图片时文字就不会跳动。
