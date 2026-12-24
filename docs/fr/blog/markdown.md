---
title: Markdown en un article
description: Titres, listes, encadrés, code, tableaux, images et notes de bas de page en un seul article, avec son Markdown.
date: 2026-12-24
---

Tout cet article est un seul fichier Markdown. Passez de «&nbsp;Page&nbsp;» à «&nbsp;Markdown&nbsp;» ci-dessus pour le voir, puis copiez-le et mettez-y vos propres mots.

## Texte

Les mots peuvent être en **gras**, *en italique*, ***les deux***, ~~barrés~~ ou en `code`. Un [lien](../guide/text.html) est souligné. Une note de bas de page[^1] met une remarque à l’écart.

Quand Markdown n’a pas de signe, écrivez du HTML&nbsp;: <mark>marqué</mark>, <ins>ajouté</ins>, H<sub>2</sub>O, 10<sup>3</sup>, <abbr title="Cascading Style Sheets">CSS</abbr>, <kbd><kbd>Ctrl</kbd>+<kbd>C</kbd></kbd> pour copier. <small>Les petits caractères sont gris.</small>

### Un titre plus petit

Un `#` de plus donne un titre plus petit. Ici, il a la même taille, mais un signe de plus.

---

Après un trait, on passe à autre chose.

## Listes

- Du pain
- Du fromage
  - un à pâte molle
  - un à pâte dure
- Des pommes

1. Coupez le pain.
2. Garnissez-le&nbsp;:
   1. d’abord le fromage,
   2. puis la pomme, en fines tranches.
3. Mangez.

### Tâches

- [x] Écrire l’article
- [x] Le lire à voix haute
- [ ] Le regarder sur un téléphone
- [ ] Le publier

## Citations

> Le premier objectif de la syntaxe de Markdown est d’être aussi lisible que possible.
>
> <small>John Gruber, [Markdown](https://daringfireball.net/projects/markdown/)</small>

## Encadrés

> [!NOTE]
> Un encadré est une citation dont la première ligne est un mot comme `[!NOTE]`.

> [!TIP]
> Il y en a cinq sortes, chacune avec sa couleur.

> [!IMPORTANT]
> Certains outils ne les connaissent pas. [Outils Markdown](../guide/text.html#tools) indique quoi ajouter.

> [!WARNING]
> S’il y en a beaucoup dans un article, plus personne n’en lit aucun.

> [!CAUTION]
> Le rouge est pour ce qu’on ne peut pas annuler.

## Code

Placez-le entre deux lignes de trois accents graves. Après les trois premiers, vous pouvez indiquer le langage.

```js
const row = (name, size) =>
  name.padEnd(12) + size.padStart(6);

console.log(row("ki.css", "7 KB"));
console.log(row("fonts", "193 KB"));
```

## Tableaux

Les deux-points de la deuxième ligne alignent une colonne&nbsp;: `:---:` au centre, et `---:` à droite, là où vont les nombres.

| Planète | Anneaux | Diamètre, km |
| ------- | :-----: | -----------: |
| Terre   |   non   |       12 756 |
| Saturne |   oui   |      120 536 |
| Neptune |   oui   |       49 528 |

## Images

![WILL FIT, chaque lettre dans une case de même largeur.](../assets/cells.svg)

Une image avec une légende demande du HTML&nbsp;:

<figure>
  <img src="../assets/docs-layout.svg" width="600" height="240" alt="Trois cadres côte à côte&nbsp;: un étroit, un large et un autre étroit.">
  <figcaption>Une page de la documentation&nbsp;: menu, texte, sommaire.</figcaption>
</figure>

## Blocs dépliables

<details>
<summary>Markdown fonctionne-t-il ici&nbsp;?</summary>

Oui, après une ligne vide&nbsp;:

- **gras**
- un [lien](../guide/blocks.html#details)

</details>

[^1]: Elle est ici, en bas, et la flèche ramène au texte.
