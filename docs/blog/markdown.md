---
title: Markdown in one post
description: Headings, lists, callouts, code, tables, pictures and footnotes in one post, with its Markdown.
date: 2026-12-24
---

This whole post is one Markdown file. Switch from Page to Markdown above to see it, then copy it and put in your own words.

## Text

Words can be **bold**, *in italics*, ***both***, ~~taken back~~ or `code`. A [link](../guide/text.html) is underlined. A footnote[^1] keeps an aside out of the way.

Where Markdown has no sign, write HTML: <mark>marked</mark>, <ins>added</ins>, H<sub>2</sub>O, 10<sup>3</sup>, <abbr title="Cascading Style Sheets">CSS</abbr>, <kbd><kbd>Ctrl</kbd>+<kbd>C</kbd></kbd>. <small>Small print is gray.</small>

### A smaller heading

One more `#` makes a heading smaller. It has the same size here, but one more mark.

---

After a line, something else begins.

## Lists

- Bread
- Cheese
  - one that is soft
  - one that is not
- Apples

1. Cut the bread.
2. Put it together:
   1. first the cheese,
   2. then the apple, in thin slices.
3. Eat it.

### Tasks

- [x] Write the post
- [x] Read it aloud
- [ ] Look at it on a phone
- [ ] Publish it

## Quotes

> The overriding design goal for Markdown’s formatting syntax is to make it as readable as possible.
>
> <small>John Gruber, [Markdown](https://daringfireball.net/projects/markdown/)</small>

## Callouts

> [!NOTE]
> A callout is a quote whose first line is a word such as `[!NOTE]`.

> [!TIP]
> There are five kinds, and each has a color.

> [!IMPORTANT]
> Not every tool knows them. [Markdown tools](../guide/text.html#tools) says what to add.

> [!WARNING]
> With many of them in one post, nobody reads any.

> [!CAUTION]
> The red one is for what cannot be undone.

## Code

Put it between two lines of three backticks. After the first three you can name the language.

```js
const row = (name, size) =>
  name.padEnd(12) + size.padStart(6);

console.log(row("ki.css", "7 KB"));
console.log(row("fonts", "193 KB"));
```

## Tables

The colons in the second line align a column: `:---:` in the middle, and `---:` at the right, where numbers belong.

| Planet  | Rings | Diameter, km |
| ------- | :---: | -----------: |
| Earth   |  no   |       12,756 |
| Saturn  |  yes  |      120,536 |
| Neptune |  yes  |       49,528 |

## Pictures

![WILL FIT, each letter in a box of the same width.](../assets/cells.svg)

A picture with a caption needs HTML:

<figure>
  <img src="../assets/docs-layout.svg" width="600" height="240" alt="Three boxes side by side: a narrow one, a wide one, and another narrow one.">
  <figcaption>A page of the docs: menu, text, contents.</figcaption>
</figure>

## More to open

<details>
<summary>Does Markdown work in here?</summary>

Yes, after an empty line:

- **bold**
- a [link](../guide/blocks.html#details)

</details>

[^1]: It is down here, and the arrow leads back.
