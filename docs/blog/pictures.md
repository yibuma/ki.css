---
title: Pictures for light and dark
description: How to draw an SVG that fits a light page and a dark one. A post with pictures and code.
date: 2026-12-22
---

A picture with a white background is a lamp in a dark room. This one has no background, so it fits both:

![WILL FIT, each letter in a box of the same width.](../assets/cells.svg)

It is an SVG, a drawing written as text. You need no program for it, only an editor.

## One gray for both

Leave the background out, and draw in a gray from the middle. `#888` has a contrast of more than 3:1 to white and to black, which is enough for lines.

```svg
<svg xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 600 240" width="600" height="240"
  fill="none" stroke="#888" stroke-width="2">
  <rect x="1" y="1" width="118" height="238"/>
  <rect x="141" y="1" width="318" height="238"/>
  <rect x="481" y="1" width="118" height="238"/>
</svg>
```

Three boxes make the layout of a page. With a few more lines for the text, it looks like this:

<figure>
  <img src="../assets/docs-layout.svg" width="600" height="240" alt="Three boxes side by side: a narrow one, a wide one, and another narrow one.">
  <figcaption>A page of our docs, in three rectangles.</figcaption>
</figure>

## The color of the text

An SVG can also stand in the page itself, not in a file. Then `currentColor` is the color of the text around it, light or dark:

```html
<svg viewBox="0 0 240 48" width="240" height="48"
  fill="none" stroke="currentColor" stroke-width="2"
  role="img" aria-label="A wave.">
  <path d="M0 24q20-40 40 0t40 0t40 0t40 0t40 0t40 0"/>
</svg>
```

<figure>
  <svg viewBox="0 0 240 48" width="240" height="48" fill="none" stroke="currentColor" stroke-width="2" role="img" aria-label="A wave.">
    <path d="M0 24q20-40 40 0t40 0t40 0t40 0t40 0t40 0"/>
  </svg>
</figure>

## Photos and screenshots

A photo is fine as it is. For a screenshot, take two, and let the browser choose:

```html
<picture>
  <source media="(prefers-color-scheme: dark)"
    srcset="dark.png">
  <img src="light.png" width="640" height="400"
    alt="The home page of ki.css.">
</picture>
```

In every case, say in `alt` what the picture shows. With `width` and `height`, the text does not jump while it loads.
