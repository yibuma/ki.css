// Builds the stylesheet, ki.css, and the pages of the docs, each when it is asked for. Run by itself, it serves the docs.
import { existsSync, readdirSync, readFileSync, watch, writeFileSync } from "node:fs";

// ---- The stylesheet: src/index.css with the files it imports, without comments ----

export function stylesheet() {
  const css = readFileSync("src/index.css", "utf8")
    .replace(/@import "(.+)" layer\((.+)\);/g, (_, file, layer) => `@layer ${layer} {\n${readFileSync(`src/${file}`, "utf8")}}`)
    .replace(/\/\*[^]*?\*\//g, "")
    .replace(/\n\s*\n/g, "\n")
    .trimStart();
  writeFileSync("ki.css", css);
  return css;
}

// ---- The docs site: a file in docs/ has the title and the description of its page, an empty line, and what goes into main. Posts are Markdown ----

// The languages of the docs, and their words for what is around the text. In tabs, $ is the heading above them, in next the
// link to the next page, in back the number of a footnote. English pages are in docs/ itself, the others in a folder for each
// language: docs/de/guide/start.html is docs/guide/start.html in German.
type Words = Record<"name" | "short" | "language" | "site" | "docs" | "menu" | "write" | "build" | "contents" | "tabs" | "next" | "home" | "breadcrumb" | "page" | "footnotes" | "back" | "footer", string>;
const languages: Record<string, Words> = {
  de: { name: "Deutsch", short: "DE", language: "Sprache", site: "Website", docs: "Dokumentation", menu: "Menü", write: "Schreiben", build: "Aufbauen", contents: "Auf dieser Seite", tabs: "$ in", next: "Weiter: $", home: "Startseite", breadcrumb: "Breadcrumb", page: "Seite", footnotes: "Fußnoten", back: "Zurück zu Verweis $", footer: "MIT-Lizenz. Gesetzt in Ioskeley Mono." },
  en: { name: "English", short: "EN", language: "Language", site: "Site", docs: "Docs", menu: "Menu", write: "Write", build: "Build", contents: "On this page", tabs: "$ in", next: "Next: $", home: "Home", breadcrumb: "Breadcrumb", page: "Page", footnotes: "Footnotes", back: "Back to reference $", footer: "MIT License. Set in Ioskeley Mono." },
  es: { name: "Español", short: "ES", language: "Idioma", site: "Sitio", docs: "Documentación", menu: "Menú", write: "Escribir", build: "Construir", contents: "En esta página", tabs: "$ en", next: "Siguiente: $", home: "Inicio", breadcrumb: "Migas de pan", page: "Página", footnotes: "Notas al pie", back: "Volver a la referencia $", footer: "Licencia MIT. Compuesto en Ioskeley Mono." },
  fr: { name: "Français", short: "FR", language: "Langue", site: "Site", docs: "Documentation", menu: "Menu", write: "Écrire", build: "Construire", contents: "Sur cette page", tabs: "$ en", next: "Suite&nbsp;: $", home: "Accueil", breadcrumb: "Fil d’Ariane", page: "Page", footnotes: "Notes de bas de page", back: "Retour à l’appel de note $", footer: "Licence MIT. Composé en Ioskeley Mono." },
  ja: { name: "日本語", short: "JA", language: "言語", site: "サイト", docs: "ドキュメント", menu: "メニュー", write: "書く", build: "組み立てる", contents: "このページの内容", tabs: "$の書き方", next: "次へ：$", home: "ホーム", breadcrumb: "パンくずリスト", page: "ページ", footnotes: "脚注", back: "本文の注 $ に戻る", footer: "MIT ライセンス。書体は Ioskeley Mono。" },
  "pt-BR": { name: "Português (Brasil)", short: "PT", language: "Idioma", site: "Site", docs: "Documentação", menu: "Menu", write: "Escrever", build: "Montar", contents: "Nesta página", tabs: "$ em", next: "Próxima: $", home: "Início", breadcrumb: "Trilha de navegação", page: "Página", footnotes: "Notas de rodapé", back: "Voltar à referência $", footer: "Licença MIT. Composto em Ioskeley Mono." },
  "zh-Hans": { name: "简体中文", short: "简体", language: "语言", site: "网站", docs: "文档", menu: "菜单", write: "写内容", build: "搭页面", contents: "本页内容", tabs: "$的写法", next: "下一页：$", home: "首页", breadcrumb: "面包屑", page: "页面", footnotes: "脚注", back: "回到引用处 $", footer: "MIT 许可证。字体为 Ioskeley Mono。" },
  "zh-Hant": { name: "繁體中文", short: "繁體", language: "語言", site: "網站", docs: "文件", menu: "選單", write: "寫內容", build: "搭頁面", contents: "本頁內容", tabs: "$的寫法", next: "下一頁：$", home: "首頁", breadcrumb: "麵包屑導覽", page: "頁面", footnotes: "註腳", back: "回到內文的註腳 $", footer: "MIT 授權條款。字型為 Ioskeley Mono。" },
};

// The menu of the docs: the pages in guide/, in this order. Some are in a group, whose name is one of the words above.
const guide: (string | { group: "write" | "build"; pages: string[] })[] = [
  "start",
  { group: "write", pages: ["text", "blocks", "forms"] },
  { group: "build", pages: ["pages", "navigation", "customize"] },
  "reference",
];

// The file behind a path of the site. The stylesheet and the fonts are not in docs/, and a post is a Markdown file.
export function fileOf(path: string) {
  if (path === "ki.css" || path.startsWith("fonts/")) return path;
  return existsSync(`docs/${path}`) ? `docs/${path}` : `docs/${path.replace(/html$/, "md")}`;
}

const read = (file: string) => (fileOf(file).endsWith(".md") ? post(file) : readFileSync(fileOf(file), "utf8"));
const title = (file: string) => read(file).match(/<h1>(.+)<\/h1>/)![1];
const languageOf = (file: string) => (file.split("/")[0] in languages ? file.split("/")[0] : "en");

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

// The Markdown of a post: the whole file, and its parts. Its title, description and date are above the text, as most tools want them.
function markdownOf(file: string) {
  const source = readFileSync(fileOf(file), "utf8").trim();
  const [, top, text] = source.match(/^---\n([^]+?)\n---\n([^]+)$/)!;
  return { source, text, ...(Bun.YAML.parse(top) as Record<"title" | "description" | "date", string>) };
}

// A post as the file of a page: what its Markdown makes and, in a second tab, the Markdown.
function post(file: string) {
  const { source, text, title: name, description, date } = markdownOf(file);
  const words = languages[languageOf(file)];

  // The parser of Bun has no footnotes and no callouts. A footnote is one line: [^name]: text.
  const texts: Record<string, string> = {};
  const notes: string[] = [];
  const markdown = text
    .replace(/^\[\^(\w+)\]: (.+)$/gm, (_, name, note) => ((texts[name] = note), ""))
    .replace(/\[\^(\w+)\]/g, (_, name) => {
      const n = notes.push(texts[name]);
      return `<sup><a href="#fn-${n}" id="fnref-${n}" data-footnote-ref aria-describedby="footnote-label">${n}</a></sup>`;
    });

  // The ids of headings are numbers, so they are the same in every language.
  let part = 0;
  let html = Bun.markdown.html(markdown)
    .replace(/<blockquote>\n<p>\[!(\w)(\w+)\]\n([^]*?)<\/blockquote>/g, (_, first, rest, text) =>
      `<div class="markdown-alert markdown-alert-${(first + rest).toLowerCase()}">\n<p class="markdown-alert-title">${first + rest.toLowerCase()}</p>\n<p>${text}</div>`)
    .replace(/<pre><code(?: class="language-(\w+)")?>/g, (_, language) => `<pre${language ? ` data-language="${language}"` : ""} tabindex="0"><code>`)
    .replace(/<h([23])>/g, (_, level) => `<h${level} id="part-${++part}">`)
    .replace(/<input type="checkbox"[^>]*>/g, "$& ")
    .trim();
  // A long post gets contents after its first lines.
  if (html.split("<h2 ").length > 3) html = html.replace("<h2 ", "<!-- contents -->\n<h2 ");
  if (notes.length) {
    const items = notes.map((note, i) => `<li id="fn-${i + 1}">\n${Bun.markdown.html(note).trim().replace("</p>", ` <a href="#fnref-${i + 1}" data-footnote-backref aria-label="${words.back.replace("$", `${i + 1}`)}">↩</a></p>`)}\n</li>`);
    html += `\n<section data-footnotes class="footnotes">\n<h2 class="sr-only" id="footnote-label">${words.footnotes}</h2>\n<ol>\n${items.join("\n")}\n</ol>\n</section>`;
  }

  return `<title>${name} · ki.css</title>
<meta name="description" content="${description}">

<article>
<nav class="kicss-breadcrumb" aria-label="${words.breadcrumb}">
  <ol>
    <li><a href="../">${words.home}</a></li>
    <li><a href="./">${title(file.replace(/[^/]+$/, "index.html"))}</a></li>
    <li aria-current="page">${name}</li>
  </ol>
</nav>
<h1>${name}</h1>
<p><small><time datetime="${date}">${date}</time></small></p>
<div class="kicss-tabs" role="group" aria-label="${name}">
<input type="radio" name="post" id="post-page" checked><label for="post-page">${words.page}</label>
<div>
${html}
</div>
<input type="radio" name="post" id="post-markdown"><label for="post-markdown">Markdown</label>
<div><pre tabindex="0" style="white-space: pre-wrap"><code>${escape(source)}</code></pre></div>
</div>
</article>`;
}

// The whole page for a file in docs/, such as de/guide/start.html.
export function render(file: string) {
  const language = languageOf(file);
  const words = languages[language];
  const folder = language === "en" ? "" : `${language}/`;
  const page = file.slice(folder.length);
  const address = page.replace("index.html", "");
  const inGuide = address.startsWith("guide/");
  const has = (path: string) => existsSync(fileOf(folder + path));

  // Links between pages stay in the language. The stylesheet, the fonts and the pictures are there once for all.
  const home = up(page);
  const root = up(file);

  // In a translation, <!-- as in English --> stands for the next block of code, demo or list in columns of the English page.
  const english = existsSync(fileOf(page)) ? read(page) : "";
  const blocks = Array.from(english.matchAll(/<pre[^]*?<\/pre>|^( *)<(\w+) class="(?:docs-demo|kicss-columns)"[^]*?^\1<\/\2>/gm), ([block]) => block.trim());

  // The posts in this language, the newest first. <!-- posts --> stands for the list of them, year by year.
  const posts = readdirSync(`docs/${folder}blog`).filter((name) => name.endsWith(".md"))
    .map((name) => ({ to: `blog/${name.replace(".md", ".html")}`, ...markdownOf(`${folder}blog/${name}`) }))
    .sort((a, b) => b.date.localeCompare(a.date));
  const years = [...new Set(posts.map(({ date }) => date.slice(0, 4)))].map((year) => {
    const items = posts.filter(({ date }) => date.startsWith(year)).map(({ to, title, date }) => `  <li><time datetime="${date}">${date}</time> <a href="${home}${to}">${title}</a></li>`);
    return `<h2 id="y${year}">${year}</h2>\n<ul class="kicss-posts">\n${items.join("\n")}\n</ul>`;
  });

  // A cell with the name of a token gets cells with its value after it: one, or two for a color, light and dark.
  const tokens = readFileSync("src/tokens.css", "utf8");
  const source = read(file)
    .replaceAll("<!-- as in English -->", () => blocks.shift() ?? "")
    .replace("<!-- posts -->", () => years.join("\n\n"))
    .replace(/^( *<td>)(--.+)<\/td>$/gm, (cell, start, token) => {
      const value = tokens.match(`${token}: (.+);`)?.[1];
      if (!value) throw new Error(`docs/${file} has ${token}, which is not in src/tokens.css`);
      return [cell, ...value.replace(/^light-dark\((.+)\)$/, "$1").split(", ").map((part) => `${start}${part}</td>`)].join("\n");
    });
  const [head] = source.split("\n\n", 1);

  // A link marks the page it leads to and, where it stands for a part of the site, the other pages of that part.
  const link = (to: string, text: string, part = to) => {
    const current = part === address ? "page" : part.endsWith("/") && address.startsWith(part) ? "true" : "";
    return `<a href="${home}${to}"${current && ` aria-current="${current}"`}>${text}</a>`;
  };

  // The menu of the docs, without the pages that are not translated yet. The next page is the one after this in it, or the post before this.
  const path =(name: string) => `guide/${name}.html`;
  const guideLink = (name: string) => link(path(name), title(folder + path(name)));
  const written = (names: string[]) => names.filter((name) => has(path(name)));
  const menu = guide.map((entry) => {
    const items = written(typeof entry === "string" ? [entry] : entry.pages).map((name) => `<li>${guideLink(name)}</li>`);
    return typeof entry === "string" ? items.join("") : `<li><small>${words[entry.group]}</small>\n  <ul>\n    ${items.join("\n    ")}\n  </ul>\n</li>`;
  });
  const order = inGuide ? written(guide.flatMap((entry) => (typeof entry === "string" ? entry : entry.pages))).map(path) : posts.map(({ to }) => to);
  const next = order.includes(address) && order[order.indexOf(address) + 1];

  // This page in each language. Where it is not written yet, the name of the language has no link.
  const translations = Object.entries(languages).map(([tag, { name }]) => {
    const to = tag === "en" ? page : `${tag}/${page}`;
    const href = existsSync(fileOf(to)) ?` href="${root}${to.replace("index.html", "")}" hreflang="${tag}"` : "";
    return `<li><a${href} lang="${tag}"${tag === language ? ` aria-current="page"` : ""}>${name}</a></li>`;
  });

  // Every h2 starts a section, which the contents list with its h3. A heading further in, as in a dialog, is not at the start of a line.
  const text = source.slice(head.length).trim();
  const contents = text.split(/^(?=<h2 id=)/m).slice(1).map((section) => {
    const [h2, ...h3] = Array.from(section.matchAll(/^<h[23] id="(.+?)">(.+)<\/h[23]>$/gm), ([, id, text]) => `<li><a href="#${id}">${text}</a>`);
    return h3.length ? `${h2}\n  <ul>\n${h3.map((item) => `    ${item}</li>\n`).join("")}  </ul>\n</li>` : `${h2}</li>`;
  });
  const toc = `<nav class="kicss-toc" aria-label="${words.contents}">\n  <ul>\n    ${indent(contents.join("\n"), 4)}\n  </ul>\n</nav>`;

  // <!-- example: name --> stands for an example. Its tabs are named after the heading above it.
  let main = text
    .split(/^(?=<h[23] id=)/m)
    .map((section) => section.replace(/^<!-- example: (.+) -->$/gm, (_, name) => example(name, words.tabs.replace("$", section.match(/>(.+)<\/h[23]>/)![1]))))
    .join("")
    .replace("<!-- contents -->", () => toc);
  // The link to the next page is inside the article of a post, where the line gets its blank line.
  if (next) main = main.replace(/(\n<\/article>)?$/, (end) => `\n\n<hr>\n<p>${words.next.replace("$", link(next, title(folder + next)))}</p>${end}`);

  // Demos stay in English, and a translation is one folder further from the pictures.
  if (folder) main = main.replaceAll('class="docs-demo"', 'class="docs-demo" lang="en"').replaceAll('<img src="../', `<img src="${root}`);

  return `<!doctype html>
<html lang="${language}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  ${indent(head, 2)}
  <link rel="stylesheet" href="${root}ki.css">${main.includes("docs-demo") ? `
  <link rel="stylesheet" href="${root}assets/site.css">` : ""}
  <link rel="preload" href="${root}fonts/ioskeley-mono/IoskeleyMono-Regular.woff2" as="font" type="font/woff2" crossorigin media="(prefers-color-scheme: light)">
  <link rel="preload" href="${root}fonts/ioskeley-mono/IoskeleyMono-SemiLight.woff2" as="font" type="font/woff2" crossorigin media="(prefers-color-scheme: dark)">
  <link rel="preload" href="${root}fonts/ioskeley-mono/IoskeleyMono-Bold.woff2" as="font" type="font/woff2" crossorigin>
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
        ${indent(menu.join("\n"), 8)}
      </ul>
    </nav>

    ${indent(toc, 4)}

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
}

// Serves the site, here and in the tests. Nothing is kept, so a reload shows every change.
export const serve = (port: number) =>
  Bun.serve({
    port,
    async fetch(request) {
      const { pathname } = new URL(request.url);
      const path = pathname.replace(/\/$/, "/index.html").slice(1);
      if (path === "ki.css") return new Response(stylesheet(), { headers: { "content-type": "text/css; charset=utf-8" } });
      const file = Bun.file(fileOf(path));
      if (!(await file.exists())) {
        // A short address, such as /guide/forms, /blog or /guide, leads to the full one, where the links of the page work.
        const short = pathname.replace(/\/$/, "");
        const end = [".html", "/index.html", "/start.html"].find((end) => existsSync(fileOf((short + end).slice(1))));
        return end ? Response.redirect(new URL(short + end.replace("index.html", ""), request.url).href) : new Response("Not found", { status: 404 });
      }
      return path.endsWith(".html") ? new Response(render(path), { headers: { "content-type": "text/html; charset=utf-8" } }) : new Response(file);
    },
  });

// While it serves, a change in src/ goes into ki.css at once, without a reload. An error, such as an import of a file that
// is not there yet, does not stop it.
if (import.meta.main) {
  watch("src", { recursive: true }, () => {
    try {
      stylesheet();
    } catch (error) {
      console.error(error);
    }
  });
  console.log(`${serve(4173).url}`);
}
