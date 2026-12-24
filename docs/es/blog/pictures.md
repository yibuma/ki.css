---
title: Imágenes para el modo claro y el oscuro
description: Cómo dibujar un SVG que quede bien en una página clara y en una oscura. Una entrada con imágenes y código.
date: 2026-12-22
---

Una imagen con fondo blanco es una lámpara en una habitación a oscuras. Esta no tiene fondo, así que queda bien en los dos casos:

![WILL FIT, con cada letra en una casilla del mismo ancho.](../assets/cells.svg)

Es un SVG, un dibujo escrito como texto. No necesitas ningún programa de dibujo, solo un editor.

## Un gris para los dos

Quita el fondo y dibuja en un gris intermedio. `#888` tiene un contraste de más de 3:1 con el blanco y con el negro, suficiente para las líneas.

```svg
<svg xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 600 240" width="600" height="240"
  fill="none" stroke="#888" stroke-width="2">
  <rect x="1" y="1" width="118" height="238"/>
  <rect x="141" y="1" width="318" height="238"/>
  <rect x="481" y="1" width="118" height="238"/>
</svg>
```

Tres recuadros forman el esquema de una página. Con unas líneas más para el texto, queda así:

<figure>
  <img src="../assets/docs-layout.svg" width="600" height="240" alt="Tres recuadros, uno al lado del otro: uno estrecho, uno ancho y otro estrecho.">
  <figcaption>Una página de nuestra documentación, en tres rectángulos.</figcaption>
</figure>

## El color del texto

Un SVG también puede estar en la propia página, y no en un archivo. Entonces `currentColor` es el color del texto que lo rodea, claro u oscuro:

```html
<svg viewBox="0 0 240 48" width="240" height="48"
  fill="none" stroke="currentColor" stroke-width="2"
  role="img" aria-label="Una onda.">
  <path d="M0 24q20-40 40 0t40 0t40 0t40 0t40 0t40 0"/>
</svg>
```

<figure>
  <svg viewBox="0 0 240 48" width="240" height="48" fill="none" stroke="currentColor" stroke-width="2" role="img" aria-label="Una onda.">
    <path d="M0 24q20-40 40 0t40 0t40 0t40 0t40 0t40 0"/>
  </svg>
</figure>

## Fotos y capturas de pantalla

Una foto está bien como está. De una captura de pantalla, haz dos y deja que elija el navegador:

```html
<picture>
  <source media="(prefers-color-scheme: dark)"
    srcset="dark.png">
  <img src="light.png" width="640" height="400"
    alt="La página de inicio de ki.css.">
</picture>
```

En todos los casos, di en `alt` qué muestra la imagen. Con `width` y `height`, el texto no salta mientras se carga.
