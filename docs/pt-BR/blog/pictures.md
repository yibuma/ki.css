---
title: Imagens para o claro e o escuro
description: Como desenhar um SVG que combina com uma página clara e com uma escura. Um post com imagens e código.
date: 2026-12-22
---

Uma imagem com fundo branco é uma lâmpada acesa em um quarto escuro. Esta não tem fundo, então combina com os dois:

![WILL FIT, cada letra em uma caixa da mesma largura.](../assets/cells.svg)

É um SVG, um desenho escrito como texto. Você não precisa de um programa de desenho, só de um editor.

## Um cinza para os dois

Deixe o fundo de fora e desenhe em um cinza médio. `#888` tem um contraste de mais de 3:1 com o branco e com o preto, o que basta para linhas.

```svg
<svg xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 600 240" width="600" height="240"
  fill="none" stroke="#888" stroke-width="2">
  <rect x="1" y="1" width="118" height="238"/>
  <rect x="141" y="1" width="318" height="238"/>
  <rect x="481" y="1" width="118" height="238"/>
</svg>
```

Três caixas formam o layout de uma página. Com mais algumas linhas para o texto, fica assim:

<figure>
  <img src="../assets/docs-layout.svg" width="600" height="240" alt="Três caixas lado a lado: uma estreita, uma larga e outra estreita.">
  <figcaption>Uma página da nossa documentação, em três retângulos.</figcaption>
</figure>

## A cor do texto

Um SVG também pode ficar na própria página, e não em um arquivo. Nesse caso, `currentColor` é a cor do texto em volta, clara ou escura:

```html
<svg viewBox="0 0 240 48" width="240" height="48"
  fill="none" stroke="currentColor" stroke-width="2"
  role="img" aria-label="Uma onda.">
  <path d="M0 24q20-40 40 0t40 0t40 0t40 0t40 0t40 0"/>
</svg>
```

<figure>
  <svg viewBox="0 0 240 48" width="240" height="48" fill="none" stroke="currentColor" stroke-width="2" role="img" aria-label="Uma onda.">
    <path d="M0 24q20-40 40 0t40 0t40 0t40 0t40 0t40 0"/>
  </svg>
</figure>

## Fotos e capturas de tela

Uma foto pode ficar como está. De uma captura de tela, faça duas e deixe o navegador escolher:

```html
<picture>
  <source media="(prefers-color-scheme: dark)"
    srcset="dark.png">
  <img src="light.png" width="640" height="400"
    alt="A página inicial do ki.css.">
</picture>
```

Em todos os casos, diga em `alt` o que a imagem mostra. Com `width` e `height`, o texto não pula durante o carregamento.
