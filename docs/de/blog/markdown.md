---
title: Markdown in einem Beitrag
description: Überschriften, Listen, Hinweiskästen, Code, Tabellen, Bilder und Fußnoten in einem Beitrag, samt seinem Markdown.
date: 2026-12-24
---

Dieser ganze Beitrag ist eine einzige Markdown-Datei. Wechsle oben von „Seite“ zu „Markdown“, um sie zu sehen. Dann kopiere sie und setze deine eigenen Worte ein.

## Text

Wörter können **fett** sein, *kursiv*, ***beides***, ~~zurückgenommen~~ oder `code`. Ein [Link](../guide/text.html) ist unterstrichen. Eine Fußnote[^1] hält eine Nebenbemerkung aus dem Weg.

Wo Markdown kein Zeichen hat, schreibst du HTML: <mark>markiert</mark>, <ins>ergänzt</ins>, H<sub>2</sub>O, 10<sup>3</sup>, <abbr title="Cascading Style Sheets">CSS</abbr>, <kbd><kbd>Strg</kbd>+<kbd>C</kbd></kbd>. <small>Kleingedrucktes ist grau.</small>

### Eine kleinere Überschrift

Ein `#` mehr macht eine Überschrift kleiner. Hier bleibt sie gleich groß, bekommt aber ein Zeichen mehr.

---

Nach einer Linie beginnt etwas anderes.

## Listen

- Brot
- Käse
  - ein weicher
  - ein harter
- Äpfel

1. Das Brot schneiden.
2. Alles belegen:
   1. zuerst mit dem Käse,
   2. dann mit dem Apfel, in dünnen Scheiben.
3. Essen.

### Aufgaben

- [x] Den Beitrag schreiben
- [x] Ihn laut vorlesen
- [ ] Ihn auf dem Handy ansehen
- [ ] Ihn veröffentlichen

## Zitate

> Das wichtigste Ziel beim Entwurf der Markdown-Syntax ist, sie so lesbar wie möglich zu machen.
>
> <small>John Gruber, [Markdown](https://daringfireball.net/projects/markdown/)</small>

## Hinweiskästen

> [!NOTE]
> Ein Hinweiskasten ist ein Zitat, dessen erste Zeile ein Wort wie `[!NOTE]` ist.

> [!TIP]
> Es gibt fünf Arten, und jede hat eine Farbe.

> [!IMPORTANT]
> Nicht jedes Tool kennt sie. Was zu ergänzen ist, steht unter [Markdown-Tools](../guide/text.html#tools).

> [!WARNING]
> Stehen viele davon in einem Beitrag, liest niemand auch nur einen.

> [!CAUTION]
> Der rote ist für alles, was sich nicht rückgängig machen lässt.

## Code

Setze ihn zwischen zwei Zeilen aus je drei Backticks. Nach den ersten drei kannst du die Sprache nennen.

```js
const row = (name, size) =>
  name.padEnd(12) + size.padStart(6);

console.log(row("ki.css", "7 KB"));
console.log(row("fonts", "193 KB"));
```

## Tabellen

Die Doppelpunkte in der zweiten Zeile richten eine Spalte aus: `:---:` in der Mitte und `---:` rechts, wo Zahlen hingehören.

| Planet | Ringe | Durchmesser, km |
| ------ | :---: | --------------: |
| Erde   | nein  |          12.756 |
| Saturn |  ja   |         120.536 |
| Neptun |  ja   |          49.528 |

## Bilder

![WILL FIT, jeder Buchstabe in einem gleich breiten Kasten.](../assets/cells.svg)

Ein Bild mit Bildunterschrift braucht HTML:

<figure>
  <img src="../assets/docs-layout.svg" width="600" height="240" alt="Drei Kästen nebeneinander: ein schmaler, ein breiter und noch ein schmaler.">
  <figcaption>Eine Seite der Dokumentation: Menü, Text, Inhalt.</figcaption>
</figure>

## Zum Aufklappen

<details>
<summary>Funktioniert Markdown auch hier drin?</summary>

Ja, nach einer Leerzeile:

- **fett**
- ein [Link](../guide/blocks.html#details)

</details>

[^1]: Sie steht hier unten, und der Pfeil führt zurück.
