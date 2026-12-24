---
title: Markdown em um post
description: Títulos, listas, caixas de aviso, código, tabelas, imagens e notas de rodapé em um só post, com o Markdown dele.
date: 2026-12-24
---

Este post inteiro é um único arquivo Markdown. Troque de “Página” para “Markdown” aqui em cima para ver o arquivo; depois copie e ponha as suas próprias palavras.

## Texto

As palavras podem ficar em **negrito**, *em itálico*, ***os dois***, ~~riscadas~~ ou como `code`. Um [link](../guide/text.html) é sublinhado. Uma nota de rodapé[^1] tira um comentário do caminho.

Quando o Markdown não tem um símbolo, escreva HTML: <mark>marcado</mark>, <ins>acrescentado</ins>, H<sub>2</sub>O, 10<sup>3</sup>, <abbr title="Cascading Style Sheets">CSS</abbr>, <kbd><kbd>Ctrl</kbd>+<kbd>C</kbd></kbd>. <small>As letras miúdas são cinza.</small>

### Um título menor

Um `#` a mais deixa o título menor. Aqui ele tem o mesmo tamanho, mas um símbolo a mais.

---

Depois de uma linha, começa outro assunto.

## Listas

- Pão
- Queijo
  - um macio
  - um duro
- Maçãs

1. Corte o pão.
2. Monte o sanduíche:
   1. primeiro o queijo,
   2. depois a maçã, em fatias finas.
3. Coma.

### Tarefas

- [x] Escrever o post
- [x] Ler em voz alta
- [ ] Ver no celular
- [ ] Publicar

## Citações

> O principal objetivo no projeto da sintaxe do Markdown é que ela seja o mais legível possível.
>
> <small>John Gruber, [Markdown](https://daringfireball.net/projects/markdown/)</small>

## Caixas de aviso

> [!NOTE]
> Uma caixa de aviso é uma citação cuja primeira linha é uma palavra como `[!NOTE]`.

> [!TIP]
> Há cinco tipos, e cada um tem uma cor.

> [!IMPORTANT]
> Nem toda ferramenta conhece essas caixas. [Ferramentas de Markdown](../guide/text.html#tools) mostra o que acrescentar.

> [!WARNING]
> Com muitas delas em um post, ninguém lê nenhuma.

> [!CAUTION]
> A vermelha é para o que não pode ser desfeito.

## Código

Ponha entre duas linhas de três crases. Depois das três primeiras, você pode dizer qual é a linguagem.

```js
const row = (name, size) =>
  name.padEnd(12) + size.padStart(6);

console.log(row("ki.css", "7 KB"));
console.log(row("fonts", "193 KB"));
```

## Tabelas

Os dois-pontos na segunda linha alinham uma coluna: `:---:` no centro e `---:` à direita, onde ficam os números.

| Planeta | Anéis | Diâmetro, km |
| ------- | :---: | -----------: |
| Terra   |  não  |       12.756 |
| Saturno |  sim  |      120.536 |
| Netuno  |  sim  |       49.528 |

## Imagens

![WILL FIT, cada letra em uma caixa da mesma largura.](../assets/cells.svg)

Uma imagem com legenda precisa de HTML:

<figure>
  <img src="../assets/docs-layout.svg" width="600" height="240" alt="Três caixas lado a lado: uma estreita, uma larga e outra estreita.">
  <figcaption>Uma página da documentação: menu, texto, sumário.</figcaption>
</figure>

## Blocos recolhíveis

<details>
<summary>O Markdown funciona aqui dentro?</summary>

Sim, depois de uma linha vazia:

- **negrito**
- um [link](../guide/blocks.html#details)

</details>

[^1]: Ela fica aqui embaixo, e a seta leva de volta.
