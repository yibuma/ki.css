# ki.css

Everything in monospace: a small stylesheet for blogs, docs and homepages. About 7 KB compressed, no JavaScript.

The name is short for Keep It Clean, Simple, Small. Without the dot it is `kicss`, the prefix of every class and token.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/home-dark.png">
  <img src=".github/home-light.png" width="640" height="800" alt="The home page of ki.css, all in one font: a large title, text, a line of code, tabs, a list, a table and a tip.">
</picture>

- Write Markdown or plain HTML. Classes are only for what HTML has no element for, such as tabs.
- Tabs, menus, dialogs and error messages work without a script.
- Light, dark or more contrast, as the reader's system asks.
- Chinese, Japanese and Korean use the fonts of the system, on taller lines.
- Your own CSS wins: ours is in cascade layers.

## Get it

```sh
bun add github:yibuma/ki.css#v0.1.0
cp -r node_modules/ki.css/{ki.css,fonts} public/
```

Link it as it is, and copy it again after an update. Do not let Bun bundle it: all the fonts would go into the stylesheet, and the page would stay empty until 500 KB are there.

Or download it [from GitHub](https://github.com/yibuma/ki.css/tags), and copy `ki.css` and `fonts/` into your site, side by side.

## Use it

This is a whole page:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <title>My site</title>
  <link rel="stylesheet" href="ki.css">
</head>
<body>
  <main>
    <h1>Hello</h1>
    <p>This is my first page in one font.</p>
  </main>
</body>
</html>
```

To change it, write CSS of your own, or set a token:

```css
:root {
  --kicss-measure: 60ch;
  --kicss-font: "JetBrains Mono", var(--kicss-font-system);
}
```

The [docs](docs/) have the rest: Start, then Text, Blocks and Forms to write with, Pages, Navigation and Customize to build with, and Reference. To read them here, run `bun run dev` and go to http://localhost:4173. They are the demo too: every page is plain HTML with this stylesheet, so copy one and put in your own text.

## Browsers

Chrome and Edge 125, Firefox 128, Safari 17.5, or newer. Reference in the docs has what older ones among them do differently.

## Development

There is nothing to install but [Bun](https://bun.com), which builds and tests, and [committed](https://github.com/crate-ci/committed), which checks commit messages. On a Mac:

```sh
brew install oven-sh/bun/bun committed
git config core.hooksPath .githooks   # once in each clone, for committed

bun run dev   # serves the docs at http://localhost:4173: reload a page to see a change
bun test      # links, translations, Reference, the line grid, phone width, and what opens
```

- `src/` is the source. Both commands join it into `ki.css`, which is committed because people install straight from GitHub.
- `fonts.ts` makes `fonts/` and `src/fonts.css` from a release of the font. It cuts each font in two, so that most pages load only the common characters. How to cut it is a first choice: the file says how to change it.
- `docs/` has the text of each page, and `build.ts` puts the rest around it. A post is a Markdown file in `docs/blog/`, and the list of posts comes from their titles and dates. `<!-- example: name -->` shows an example from `examples/`, with its code. The tables of tokens in Reference get their values from `src/tokens.css`.
- `docs/de/` and so on are translations, line by line. `<!-- as in English -->` stands for the next block of code, demo or list in columns of the English page. A new post can be in English first.

People install a tag, so a change reaches them with the next release. To make one, open [Actions → Release](https://github.com/yibuma/ki.css/actions/workflows/release.yml), choose *Run workflow*, then run `git pull`. The version and `CHANGELOG.md` come from the [commit messages](https://www.conventionalcommits.org): before 1.0.0, `feat` and a breaking change (`feat!`) make a new minor version, `fix` and `perf` a patch. Never move a tag that is on GitHub, because lockfiles keep what it was.

## Credits

The font is [Ioskeley Mono](https://github.com/ahatem/IoskeleyMono) by Ahmed Hatem, cut into smaller files without ligatures, in `fonts/ioskeley-mono/` with its license.

The design takes cues from the website of [Commit Mono](https://commitmono.com).

## License

MIT for the code. The font is under the SIL Open Font License 1.1.
