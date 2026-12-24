---
title: 一つの記事で見る Markdown
description: 見出し、リスト、コールアウト、コード、表、図、脚注を一つの記事に。元の Markdown も見られます。
date: 2026-12-24
---

この記事は、まるごと 1 つの Markdown ファイルです。上のタブを「ページ」から「Markdown」に切り替えると中身が見えます。コピーして、自分の文章に書き換えてください。

## 文字

文字は**太字**、*斜体*、***その両方***、~~取り消し~~、`code` にできます。[リンク](../guide/text.html)には下線が付きます。脚注[^1]を使えば、補足が本文の邪魔をしません。

Markdown に記法がないものは、HTML で書きます。<mark>目印</mark>、<ins>追加</ins>、H<sub>2</sub>O、10<sup>3</sup>、<abbr title="Cascading Style Sheets">CSS</abbr>、<kbd><kbd>Ctrl</kbd>+<kbd>C</kbd></kbd> のようなキーです。<small>小さな注記は灰色です。</small>

### 一段小さい見出し

`#` を 1 つ増やすと、見出しが一段小さくなります。ここでは大きさは同じで、記号が 1 つ増えます。

---

線の後は、別の話です。

## リスト

- パン
- チーズ
  - やわらかいもの
  - かたいもの
- りんご

1. パンを切る。
2. 具をのせる。
   1. まずチーズ、
   2. 次に薄切りのりんご。
3. 食べる。

### タスク

- [x] 記事を書く
- [x] 声に出して読む
- [ ] スマートフォンで見る
- [ ] 公開する

## 引用

> Markdown の書式を設計するうえで最も重視した目標は、できるかぎり読みやすくすることです。
>
> <small>John Gruber、[Markdown](https://daringfireball.net/projects/markdown/)</small>

## コールアウト

> [!NOTE]
> コールアウトは、1 行目に `[!NOTE]` のような語を書いた引用です。

> [!TIP]
> 5 種類あり、それぞれに色があります。

> [!IMPORTANT]
> 対応していないツールもあります。何を足せばよいかは「[Markdown ツール](../guide/text.html#tools)」にあります。

> [!WARNING]
> 1 つの記事にたくさん置くと、どれも読まれなくなります。

> [!CAUTION]
> 赤は、元に戻せないことに使います。

## コード

バッククォート 3 つの行 2 本ではさみます。最初の 3 つの後には、言語の名前を書けます。

```js
const row = (name, size) =>
  name.padEnd(12) + size.padStart(6);

console.log(row("ki.css", "7 KB"));
console.log(row("fonts", "193 KB"));
```

## 表

2 行目のコロンで列をそろえます。`:---:` は中央、`---:` は右で、数字は右にそろえます。

| 惑星   |  環  | 直径（km） |
| ------ | :--: | ---------: |
| 地球   | なし |     12,756 |
| 土星   | あり |    120,536 |
| 海王星 | あり |     49,528 |

## 図

![WILL FIT の文字。1 文字ずつ、同じ幅の枠に入っている。](../assets/cells.svg)

説明の付いた図には HTML を使います。

<figure>
  <img src="../assets/docs-layout.svg" width="600" height="240" alt="横に並んだ 3 つの枠。左から、狭い枠、広い枠、狭い枠。">
  <figcaption>ドキュメントのページ：メニュー、本文、目次。</figcaption>
</figure>

## 折りたたみ

<details>
<summary>この中でも Markdown を使えますか？</summary>

使えます。空行を 1 つ入れてください。

- **太字**
- [リンク](../guide/blocks.html#details)

</details>

[^1]: 脚注はここにあります。矢印で本文に戻れます。
