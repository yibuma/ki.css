---
title: Des images pour le clair et le sombre
description: Comment dessiner un SVG qui convient à une page claire et à une page sombre. Un article avec des images et du code.
date: 2026-12-22
---

Une image à fond blanc, c’est une lampe dans une pièce sombre. Celle-ci n’a pas de fond, et convient donc aux deux&nbsp;:

![WILL FIT, chaque lettre dans une case de même largeur.](../assets/cells.svg)

C’est un SVG, un dessin écrit sous forme de texte. Pas besoin de logiciel de dessin, un éditeur suffit.

## Un seul gris pour les deux

Supprimez le fond, et dessinez dans un gris moyen. `#888` a un contraste de plus de 3:1 avec le blanc comme avec le noir, ce qui suffit pour des traits.

```svg
<svg xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 600 240" width="600" height="240"
  fill="none" stroke="#888" stroke-width="2">
  <rect x="1" y="1" width="118" height="238"/>
  <rect x="141" y="1" width="318" height="238"/>
  <rect x="481" y="1" width="118" height="238"/>
</svg>
```

Trois cadres forment la mise en page. Avec quelques traits de plus pour le texte, cela donne&nbsp;:

<figure>
  <img src="../assets/docs-layout.svg" width="600" height="240" alt="Trois cadres côte à côte&nbsp;: un étroit, un large et un autre étroit.">
  <figcaption>Une page de notre documentation, en trois rectangles.</figcaption>
</figure>

## La couleur du texte

Un SVG peut aussi se trouver dans la page elle-même, et non dans un fichier. Dans ce cas, `currentColor` est la couleur du texte qui l’entoure, claire ou sombre&nbsp;:

```html
<svg viewBox="0 0 240 48" width="240" height="48"
  fill="none" stroke="currentColor" stroke-width="2"
  role="img" aria-label="Une onde.">
  <path d="M0 24q20-40 40 0t40 0t40 0t40 0t40 0t40 0"/>
</svg>
```

<figure>
  <svg viewBox="0 0 240 48" width="240" height="48" fill="none" stroke="currentColor" stroke-width="2" role="img" aria-label="Une onde.">
    <path d="M0 24q20-40 40 0t40 0t40 0t40 0t40 0t40 0"/>
  </svg>
</figure>

## Photos et captures d’écran

Une photo convient telle quelle. Pour une capture d’écran, faites-en deux, et laissez le navigateur choisir&nbsp;:

```html
<picture>
  <source media="(prefers-color-scheme: dark)"
    srcset="dark.png">
  <img src="light.png" width="640" height="400"
    alt="La page d’accueil de ki.css.">
</picture>
```

Dans tous les cas, dites dans `alt` ce que montre l’image. Avec `width` et `height`, le texte ne saute pas pendant le chargement.
