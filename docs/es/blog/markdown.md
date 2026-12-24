---
title: Markdown en una entrada
description: Encabezados, listas, avisos, código, tablas, imágenes y notas al pie en una sola entrada, con su Markdown.
date: 2026-12-24
---

Toda esta entrada es un solo archivo de Markdown. Pasa de “Página” a “Markdown” aquí arriba para verlo; luego cópialo y pon tus propias palabras.

## Texto

Las palabras pueden ir en **negrita**, *en cursiva*, ***las dos cosas***, ~~tachadas~~ o como `code`. Un [enlace](../guide/text.html) va subrayado. Una nota al pie[^1] deja un comentario al margen.

Cuando Markdown no tiene un signo, escribe HTML: <mark>marcado</mark>, <ins>añadido</ins>, H<sub>2</sub>O, 10<sup>3</sup>, <abbr title="Cascading Style Sheets">CSS</abbr>, <kbd><kbd>Ctrl</kbd>+<kbd>C</kbd></kbd> para copiar. <small>La letra pequeña es gris.</small>

### Un encabezado menor

Un `#` más hace menor un encabezado. Aquí tiene el mismo tamaño, pero un signo más.

---

Después de una línea empieza otra cosa.

## Listas

- Pan
- Queso
  - uno blando
  - uno curado
- Manzanas

1. Corta el pan.
2. Monta el bocadillo:
   1. primero el queso,
   2. después la manzana, en láminas finas.
3. Cómetelo.

### Tareas

- [x] Escribir la entrada
- [x] Leerla en voz alta
- [ ] Verla en un teléfono
- [ ] Publicarla

## Citas

> El objetivo principal al diseñar la sintaxis de Markdown es que sea lo más legible posible.
>
> <small>John Gruber, [Markdown](https://daringfireball.net/projects/markdown/)</small>

## Avisos

> [!NOTE]
> Un aviso es una cita cuya primera línea es una palabra como `[!NOTE]`.

> [!TIP]
> Hay cinco tipos, y cada uno tiene su color.

> [!IMPORTANT]
> No todas las herramientas los conocen. En [Herramientas de Markdown](../guide/text.html#tools) se explica qué añadir.

> [!WARNING]
> Si hay muchos en una entrada, nadie lee ninguno.

> [!CAUTION]
> El rojo es para lo que no se puede deshacer.

## Código

Ponlo entre dos líneas de tres acentos graves. Después de los tres primeros puedes indicar el lenguaje.

```js
const row = (name, size) =>
  name.padEnd(12) + size.padStart(6);

console.log(row("ki.css", "7 KB"));
console.log(row("fonts", "193 KB"));
```

## Tablas

Los dos puntos de la segunda línea alinean una columna: `:---:` en el centro y `---:` a la derecha, donde van los números.

| Planeta | Anillos | Diámetro, km |
| ------- | :-----: | -----------: |
| Tierra  |   no    |       12 756 |
| Saturno |   sí    |      120 536 |
| Neptuno |   sí    |       49 528 |

## Imágenes

![WILL FIT, con cada letra en una casilla del mismo ancho.](../assets/cells.svg)

Una imagen con pie necesita HTML:

<figure>
  <img src="../assets/docs-layout.svg" width="600" height="240" alt="Tres recuadros, uno al lado del otro: uno estrecho, uno ancho y otro estrecho.">
  <figcaption>Una página de la documentación: menú, texto, índice.</figcaption>
</figure>

## Bloques plegables

<details>
<summary>¿Funciona Markdown aquí dentro?</summary>

Sí, después de una línea vacía:

- **negrita**
- un [enlace](../guide/blocks.html#details)

</details>

[^1]: Está aquí abajo, y la flecha lleva de vuelta.
