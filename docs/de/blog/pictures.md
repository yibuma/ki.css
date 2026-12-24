---
title: Bilder für Hell und Dunkel
description: So zeichnest du ein SVG, das auf eine helle und auf eine dunkle Seite passt. Ein Beitrag mit Bildern und Code.
date: 2026-12-22
---

Ein Bild mit weißem Hintergrund ist wie eine Lampe in einem dunklen Zimmer. Dieses hier hat keinen Hintergrund und passt deshalb zu beidem:

![WILL FIT, jeder Buchstabe in einem gleich breiten Kasten.](../assets/cells.svg)

Es ist ein SVG, eine Zeichnung, die als Text geschrieben ist. Du brauchst dafür kein Zeichenprogramm, nur einen Editor.

## Ein Grau für beides

Lass den Hintergrund weg und zeichne in einem mittleren Grau. `#888` hat zu Weiß und zu Schwarz einen Kontrast von mehr als 3:1, und das reicht für Linien.

```svg
<svg xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 600 240" width="600" height="240"
  fill="none" stroke="#888" stroke-width="2">
  <rect x="1" y="1" width="118" height="238"/>
  <rect x="141" y="1" width="318" height="238"/>
  <rect x="481" y="1" width="118" height="238"/>
</svg>
```

Drei Kästen ergeben das Layout einer Seite. Mit ein paar Linien mehr für den Text sieht es so aus:

<figure>
  <img src="../assets/docs-layout.svg" width="600" height="240" alt="Drei Kästen nebeneinander: ein schmaler, ein breiter und noch ein schmaler.">
  <figcaption>Eine Seite unserer Dokumentation, in drei Rechtecken.</figcaption>
</figure>

## Die Farbe des Textes

Ein SVG kann auch direkt in der Seite stehen statt in einer Datei. Dann ist `currentColor` die Farbe des Textes ringsum, hell oder dunkel:

```html
<svg viewBox="0 0 240 48" width="240" height="48"
  fill="none" stroke="currentColor" stroke-width="2"
  role="img" aria-label="Eine Welle.">
  <path d="M0 24q20-40 40 0t40 0t40 0t40 0t40 0t40 0"/>
</svg>
```

<figure>
  <svg viewBox="0 0 240 48" width="240" height="48" fill="none" stroke="currentColor" stroke-width="2" role="img" aria-label="Eine Welle.">
    <path d="M0 24q20-40 40 0t40 0t40 0t40 0t40 0t40 0"/>
  </svg>
</figure>

## Fotos und Screenshots

Ein Foto kann bleiben, wie es ist. Von einem Screenshot machst du zwei und lässt den Browser wählen:

```html
<picture>
  <source media="(prefers-color-scheme: dark)"
    srcset="dark.png">
  <img src="light.png" width="640" height="400"
    alt="Die Startseite von ki.css.">
</picture>
```

Sag in jedem Fall in `alt`, was auf dem Bild zu sehen ist. Mit `width` und `height` springt der Text beim Laden nicht.
