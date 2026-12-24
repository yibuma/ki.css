---
title: 深色淺色都好看的圖片
description: 怎麼畫一張 SVG，放在淺色和深色的頁面上都合適。一篇有圖片和程式碼的文章。
date: 2026-12-22
---

白底的圖片，就像在黑暗的房間裡開了一盞燈。這一張沒有背景，所以兩邊都合適：

![WILL FIT，每個字母都在一樣寬的格子裡。](../assets/cells.svg)

它是一張 SVG，也就是用文字寫出來的圖。不需要繪圖軟體，有個編輯器就行。

## 兩邊都能用的灰色

不要背景，用中間的灰色來畫。`#888` 和白色、和黑色的對比度都超過 3:1，畫線足夠了。

```svg
<svg xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 600 240" width="600" height="240"
  fill="none" stroke="#888" stroke-width="2">
  <rect x="1" y="1" width="118" height="238"/>
  <rect x="141" y="1" width="318" height="238"/>
  <rect x="481" y="1" width="118" height="238"/>
</svg>
```

三個方框，就是一個頁面的版面。再加幾條線代表文字，就成了這樣：

<figure>
  <img src="../assets/docs-layout.svg" width="600" height="240" alt="三個並排的方框：一個窄的、一個寬的，再一個窄的。">
  <figcaption>我們文件的一個頁面，用三個長方形畫成。</figcaption>
</figure>

## 和文字一樣的顏色

SVG 也可以直接寫在頁面裡，不放在單獨的檔案裡。這時 `currentColor` 就是周圍文字的顏色，深色淺色都跟著變：

```html
<svg viewBox="0 0 240 48" width="240" height="48"
  fill="none" stroke="currentColor" stroke-width="2"
  role="img" aria-label="一條波浪線。">
  <path d="M0 24q20-40 40 0t40 0t40 0t40 0t40 0t40 0"/>
</svg>
```

<figure>
  <svg viewBox="0 0 240 48" width="240" height="48" fill="none" stroke="currentColor" stroke-width="2" role="img" aria-label="一條波浪線。">
    <path d="M0 24q20-40 40 0t40 0t40 0t40 0t40 0t40 0"/>
  </svg>
</figure>

## 照片和螢幕截圖

照片保持原樣就好。螢幕截圖就截兩張，讓瀏覽器來選：

```html
<picture>
  <source media="(prefers-color-scheme: dark)"
    srcset="dark.png">
  <img src="light.png" width="640" height="400"
    alt="ki.css 的首頁。">
</picture>
```

不管哪一種，都要在 `alt` 裡說清楚圖上有什麼。寫上 `width` 和 `height`，載入圖片時文字就不會跳動。
