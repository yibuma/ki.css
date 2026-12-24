---
title: ライトでもダークでも見やすい図
description: 明るいページにも暗いページにも合う SVG の描き方。図とコードのある記事です。
date: 2026-12-22
---

背景が白い画像は、暗い部屋の電灯のようにまぶしく見えます。次の図には背景がないので、どちらにも合います。

![WILL FIT の文字。1 文字ずつ、同じ幅の枠に入っている。](../assets/cells.svg)

これは SVG、つまりテキストで書いた図です。描画ソフトは要りません。エディターだけで描けます。

## どちらにも合う灰色

背景は付けず、中間の灰色で描きます。`#888` は、白とも黒ともコントラスト比が 3:1 を超えます。線ならこれで十分です。

```svg
<svg xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 600 240" width="600" height="240"
  fill="none" stroke="#888" stroke-width="2">
  <rect x="1" y="1" width="118" height="238"/>
  <rect x="141" y="1" width="318" height="238"/>
  <rect x="481" y="1" width="118" height="238"/>
</svg>
```

3 つの枠で、ページのレイアウトになります。文字の代わりに線を何本か足すと、こうなります。

<figure>
  <img src="../assets/docs-layout.svg" width="600" height="240" alt="横に並んだ 3 つの枠。左から、狭い枠、広い枠、狭い枠。">
  <figcaption>このサイトのドキュメントのページを、3 つの長方形で。</figcaption>
</figure>

## 文字と同じ色

SVG は、ファイルにせず、ページに直接書くこともできます。その場合、`currentColor` は周りの文字の色になります。ライトでもダークでも同じです。

```html
<svg viewBox="0 0 240 48" width="240" height="48"
  fill="none" stroke="currentColor" stroke-width="2"
  role="img" aria-label="波。">
  <path d="M0 24q20-40 40 0t40 0t40 0t40 0t40 0t40 0"/>
</svg>
```

<figure>
  <svg viewBox="0 0 240 48" width="240" height="48" fill="none" stroke="currentColor" stroke-width="2" role="img" aria-label="波。">
    <path d="M0 24q20-40 40 0t40 0t40 0t40 0t40 0t40 0"/>
  </svg>
</figure>

## 写真とスクリーンショット

写真はそのままでかまいません。スクリーンショットは 2 枚撮って、ブラウザーに選ばせます。

```html
<picture>
  <source media="(prefers-color-scheme: dark)"
    srcset="dark.png">
  <img src="light.png" width="640" height="400"
    alt="ki.css のトップページ。">
</picture>
```

どの場合も、何が写っているかを `alt` に書きます。`width` と `height` があれば、読み込み中に文章の位置がずれません。
