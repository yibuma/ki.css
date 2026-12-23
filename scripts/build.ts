// Builds the stylesheet into dist/, then the docs site, with the stylesheet and its fonts, into _site/.
import { cpSync, existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

// ---- The stylesheet: src/index.css with the files it imports, without comments ----

const css = readFileSync("src/index.css", "utf8")
  .replace(/@import "(.+)" layer\((.+)\);/g, (_, file, layer) => `@layer ${layer} {\n${readFileSync(`src/${file}`, "utf8")}}`)
  .replace(/\/\*[^]*?\*\//g, "")
  .replace(/\n\s*\n/g, "\n")
  .trimStart();
writeFileSync("dist/ki.css", css);

// ---- The docs site: a file in docs/ has the title and the description of its page, an empty line, and what goes into main ----

rmSync("_site", { recursive: true, force: true });
cpSync("docs", "_site", { recursive: true });
for (const dir of ["dist", "fonts"]) cpSync(dir, `_site/${dir}`, { recursive: true });

// The languages of the docs, and their words for what is around the text. In tabs, $ is the heading above them.
// English pages are in docs/ itself, the others in a folder for each language: docs/de/guide/start.html is docs/guide/start.html in German.
type Words = Record<"name" | "short" | "language" | "site" | "docs" | "menu" | "contents" | "tabs" | "footer", string>;
const languages: Record<string, Words> = {
  de: { name: "Deutsch", short: "DE", language: "Sprache", site: "Website", docs: "Dokumentation", menu: "Menü", contents: "Auf dieser Seite", tabs: "$ in", footer: "MIT-Lizenz. Gesetzt in Ioskeley Mono." },
  en: { name: "English", short: "EN", language: "Language", site: "Site", docs: "Docs", menu: "Menu", contents: "On this page", tabs: "$ in", footer: "MIT License. Set in Ioskeley Mono." },
  es: { name: "Español", short: "ES", language: "Idioma", site: "Sitio", docs: "Documentación", menu: "Menú", contents: "En esta página", tabs: "$ en", footer: "Licencia MIT. Compuesto en Ioskeley Mono." },
  fr: { name: "Français", short: "FR", language: "Langue", site: "Site", docs: "Documentation", menu: "Menu", contents: "Sur cette page", tabs: "$ en", footer: "Licence MIT. Composé en Ioskeley Mono." },
  ja: { name: "日本語", short: "JA", language: "言語", site: "サイト", docs: "ドキュメント", menu: "メニュー", contents: "このページの内容", tabs: "$の書き方", footer: "MIT ライセンス。書体は Ioskeley Mono。" },
  "pt-BR": { name: "Português (Brasil)", short: "PT", language: "Idioma", site: "Site", docs: "Documentação", menu: "Menu", contents: "Nesta página", tabs: "$ em", footer: "Licença MIT. Composto em Ioskeley Mono." },
  "zh-Hans": { name: "简体中文", short: "简体", language: "语言", site: "网站", docs: "文档", menu: "菜单", contents: "本页内容", tabs: "$的写法", footer: "MIT 许可证。字体为 Ioskeley Mono。" },
  "zh-Hant": { name: "繁體中文", short: "繁體", language: "語言", site: "網站", docs: "文件", menu: "選單", contents: "本頁內容", tabs: "$的寫法", footer: "MIT 授權條款。字型為 Ioskeley Mono。" },
};

// The menu of the docs: the pages in guide/.
const guide = ["start", "text", "layout", "forms", "customize", "reference"];

const read = (file: string) => readFileSync(`docs/${file}`, "utf8");
const title = (file: string) => read(file).match(/<h1>(.+)<\/h1>/)![1];

// From a page to the folder its path starts in: ../ from guide/start.html.
const up = (path: string) => "../".repeat(path.split("/").length - 1) || "./";

const escape = (text: string) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

// Indents every line but the first, and none in a pre.
const indent = (html: string, spaces: number) =>
  html.replace(/<pre[^]*?<\/pre>|\n(?!\n)/g, (match) => (match === "\n" ? match + " ".repeat(spaces) : match));

// An example from examples/: how it looks, then its code, in two tabs if there is Markdown for it too.
function example(name: string, label: string) {
  const html = readFileSync(`examples/${name}.html`, "utf8").trim();
  const demo = `<div class="docs-demo">\n  ${indent(html, 2)}\n</div>`;
  if (!existsSync(`examples/${name}.md`)) return `${demo}\n<pre data-language="html" tabindex="0"><code>${escape(html)}</code></pre>`;

  const markdown = readFileSync(`examples/${name}.md`, "utf8").trim();
  return `${demo}
<div class="kicss-tabs" role="group" aria-label="${label}">
  <input type="radio" name="${name}" id="${name}-md" checked><label for="${name}-md">Markdown</label>
  <div><pre tabindex="0"><code>${escape(markdown)}</code></pre></div>
  <input type="radio" name="${name}" id="${name}-html"><label for="${name}-html">HTML</label>
  <div><pre tabindex="0"><code>${escape(html)}</code></pre></div>
</div>`;
}

const files = readdirSync("docs", { recursive: true, encoding: "utf8" }).filter((file) => file.endsWith(".html"));
for (const file of files) {
  const [first] = file.split("/");
  const language = first in languages ? first : "en";
  const words = languages[language];
  const folder = language === "en" ? "" : `${language}/`;
  const page = file.slice(folder.length);
  const address = page.replace("index.html", "");
  const inGuide = address.startsWith("guide/");
  const has = (path: string) => existsSync(`docs/${folder}${path}`);

  // Links between pages stay in the language. The stylesheet, the fonts and the pictures are there once for all.
  const home = up(page);
  const root = up(file);

  // In a translation, <!-- as in English --> stands for the next block of code or the next demo of the English page.
  const english = existsSync(`docs/${page}`) ? read(page) : "";
  const blocks = Array.from(english.matchAll(/<pre[^]*?<\/pre>|^( *)<(\w+) class="docs-demo"[^]*?^\1<\/\2>/gm), ([block]) => block.trim());
  const source = read(file).replaceAll("<!-- as in English -->", () => blocks.shift() ?? "");
  const [head] = source.split("\n\n", 1);

  // A link marks the page it leads to and, where it stands for a part of the site, the other pages of that part.
  const link = (to: string, text: string, part = to) => {
    const current = part === address ? "page" : part.endsWith("/") && address.startsWith(part) ? "true" : "";
    return `<a href="${home}${to}"${current && ` aria-current="${current}"`}>${text}</a>`;
  };

  // This page in each language. Where it is not written yet, the name of the language has no link.
  const translations = Object.entries(languages).map(([tag, { name }]) => {
    const to = tag === "en" ? page : `${tag}/${page}`;
    const href = existsSync(`docs/${to}`) ? ` href="${root}${to.replace("index.html", "")}" hreflang="${tag}"` : "";
    return `<li><a${href} lang="${tag}"${tag === language ? ` aria-current="page"` : ""}>${name}</a></li>`;
  });

  // Every h2 starts a section, which the contents list with its h3. A heading further in, as in a dialog, is not at the start of a line.
  const sections = source.slice(head.length).trim().split(/^(?=<h2 id=)/m);
  const contents = sections.slice(1).map((section) => {
    const [h2, ...h3] = Array.from(section.matchAll(/^<h[23] id="(.+?)">(.+)<\/h[23]>$/gm), ([, id, text]) => `<li><a href="#${id}">${text}</a>`);
    return h3.length ? `${h2}\n  <ul>\n${h3.map((item) => `    ${item}</li>\n`).join("")}  </ul>\n</li>` : `${h2}</li>`;
  });

  // <!-- example: name --> stands for an example.
  let main = sections
    .map((section) => section.replace(/^<!-- example: (.+) -->$/gm, (_, name) => example(name, words.tabs.replace("$", section.match(/>(.+)<\/h2>/)![1]))))
    .join("");

  // Demos stay in English, and a translation is one folder further from the pictures.
  if (folder) main = main.replaceAll('class="docs-demo"', 'class="docs-demo" lang="en"').replaceAll('<img src="../', `<img src="${root}`);

  const html = `<!doctype html>
<html lang="${language}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  ${indent(head, 2)}
  <link rel="preload" href="${root}fonts/ioskeley-mono/IoskeleyMono-Regular.woff2" as="font" type="font/woff2" crossorigin media="(prefers-color-scheme: light)">
  <link rel="preload" href="${root}fonts/ioskeley-mono/IoskeleyMono-SemiLight.woff2" as="font" type="font/woff2" crossorigin media="(prefers-color-scheme: dark)">
  <link rel="preload" href="${root}fonts/ioskeley-mono/IoskeleyMono-Bold.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${root}dist/ki.css">${main.includes("docs-demo") ? `
  <link rel="stylesheet" href="${root}assets/site.css">` : ""}
</head>
<body>
  <header>${inGuide ? `
    <button type="button" class="kicss-docs-toggle" popovertarget="docs-menu" aria-label="${words.menu}"></button>` : ""}
    <a href="${home}"><strong>ki.css</strong></a>
    <nav aria-label="${words.site}">
      <ul>
        <li>${link("guide/start.html", words.docs, "guide/")}</li>
        <li>${link("blog/", title(`${folder}blog/index.html`))}</li>
      </ul>
    </nav>
    <div class="kicss-dropdown">
      <button type="button" popovertarget="language-list" aria-label="${words.language}: ${words.short}">${words.short}</button>
      <nav id="language-list" popover aria-label="${words.language}">
        <ul>
          ${translations.join("\n          ")}
        </ul>
      </nav>
    </div>
  </header>

${inGuide ? `  <div class="kicss-docs">
    <nav class="kicss-docs-nav" id="docs-menu" popover aria-label="${words.docs}">
      <ul>
        ${guide.map((name) => `guide/${name}.html`).filter(has).map((path) => `<li>${link(path, title(folder + path))}</li>`).join("\n        ")}
      </ul>
    </nav>

    <nav class="kicss-toc" aria-label="${words.contents}">
      <ul>
        ${indent(contents.join("\n"), 8)}
      </ul>
    </nav>

    <main>
      ${indent(main, 6)}
    </main>
  </div>` : `  <main>
    ${indent(main, 4)}
  </main>`}

  <footer>
    <p>${words.footer}</p>
  </footer>
</body>
</html>
`;
  writeFileSync(`_site/${file}`, html);
}
console.log(`_site/  ${files.length} pages`);

// Serves the site, for dev.ts and the tests.
export const serve = (port: number) =>
  Bun.serve({
    port,
    async fetch(request) {
      const file = Bun.file(`_site${new URL(request.url).pathname.replace(/\/$/, "/index.html")}`);
      return (await file.exists()) ? new Response(file) : new Response("Not found", { status: 404 });
    },
  });
