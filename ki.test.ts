// What breaks without anyone seeing it. The tests build ki.css and the pages themselves, so `bun test` is all it takes.
// The pages open in a browser that Bun finds: the one in macOS on a Mac, Chrome elsewhere.
import { afterAll, expect, test } from "bun:test";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { fileOf, render, serve, stylesheet } from "./build";

const pages = readdirSync("docs", { recursive: true, encoding: "utf8" }).filter((file) => /\.(html|md)$/.test(file)).map((file) => `/${file.replace(/md$/, "html")}`);
const built = Object.fromEntries(pages.map((url) => [url, render(url.slice(1))]));

// How the address of a page starts: "/de" in German, "" in English. The rest is the same in every language.
const languageOf = (url: string) => url.match(/^\/[a-z]{2}(-\w+)?(?=\/)/)?.[0] ?? "";

const site = serve(0);
const view = new Bun.WebView({ width: 360, height: 720 });
afterAll(() => {
  view.close();
  site.stop(true);
});
const open = (url: string) => view.navigate(new URL(url, site.url).href);

test("every link and id leads somewhere, and every page is linked to", () => {
  // The values of some attributes on a page.
  const values = (url: string, names: string) =>
    (built[url].match(/<\w[^>]*>/g) ?? []).flatMap((tag) => [...tag.matchAll(RegExp(`\\s(?:${names})="([^"]*)"`, "g"))].map(([, value]) => value));

  const ids = Object.fromEntries(pages.map((url) => [url, values(url, "id")]));
  const linked = new Set<string>();
  const broken: string[] = [];
  for (const url of pages) {
    if (new Set(ids[url]).size < ids[url].length) broken.push(`an id is there twice on ${url}`);
    for (const id of values(url, "for|popovertarget|commandfor|aria-describedby|aria-labelledby")) {
      if (!ids[url].includes(id)) broken.push(`${id} on ${url}`);
    }
    for (const link of values(url, "href|src").filter((link) => !link.startsWith("http"))) {
      const { pathname, hash } = new URL(link, `http://docs${url}`);
      const to = pathname.replace(/\/$/, "/index.html");
      if (!existsSync(fileOf(to.slice(1))) || (hash && !ids[to].includes(hash.slice(1)))) broken.push(`${link} on ${url}`);
      if (to !== url && languageOf(to) === languageOf(url)) linked.add(to);
    }
  }
  expect(broken).toEqual([]);
  // A new page of the guide has no link until its name is in build.ts.
  expect(pages.filter((url) => !linked.has(url))).toEqual([]);
});

test("a short address leads to the page", async () => {
  const leads = async (address: string) => {
    const { status, url } = await fetch(new URL(address, site.url));
    return status === 200 ? new URL(url).pathname : status;
  };
  expect(await leads("/guide/forms")).toBe("/guide/forms.html");
  expect(await leads("/guide")).toBe("/guide/start.html");
  expect(await leads("/blog")).toBe("/blog/");
  expect(await leads("/de")).toBe("/de/");
  expect(await leads("/zh-Hans/guide/forms/")).toBe("/zh-Hans/guide/forms.html");
  expect(await leads("/guide/nothing")).toBe(404);
});

test("a translation has the tags, links and code of the English page, line by line", () => {
  // Not the words in some attributes, and not the lists of posts, because a new post may be in English first.
  // Sorted, because words may change places within a line.
  const lines = (url: string) =>
    built[url].match(/<main>[^]*<\/main>/)![0].replace(/<ul class="kicss-posts">[^]*?<\/ul>/g, "").split("\n").map((line) =>
      (line.match(/<code>.*?<\/code>|<[^>]+>/g) ?? [])
        .map((tag) => tag.replace(/ (lang|src)="[^"]*"/g, "").replace(/ (alt|aria-label|title)="[^"]+"/g, " $1"))
        .sort()
        .join(" "),
    );
  for (const url of pages) {
    const english = url.slice(languageOf(url).length);
    if (pages.includes(english)) expect(lines(url), url).toEqual(lines(english));
  }
});

test("Reference has every class, attribute and token", () => {
  const css = stylesheet();
  const page = built["/guide/reference.html"];
  const names = (text: string, pattern: RegExp) => [...new Set([...text.matchAll(pattern)].map(([, name]) => name))].sort();

  expect(names(page, />(kicss-[a-z-]+)<\/a>/g)).toEqual(names(css, /\.(kicss-[a-z-]+)/g));
  // Without the attributes that only Markdown tools write, for footnotes.
  expect(names(page, />((?:aria|data)-[a-z-]+)<\/a>/g)).toEqual(names(css, /\[((?:aria|data)-(?!footnote)[a-z-]+)/g));
  expect(names(page, /<(?:td|dt)>(--kicss-[a-z-]+)</g)).toEqual(names(css, /var\((--kicss-[a-z-]+)/g));
});

test("on a phone no page scrolls sideways, and the font loads", async () => {
  for (const url of pages) {
    await open(url);
    const found = await view.evaluate(`(document.body.offsetWidth, document.fonts.ready).then(() => ({
      sideways: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      font: [...document.fonts].some(({ status }) => status === "loaded") && [...document.fonts].every(({ status }) => status !== "error"),
    }))`);
    expect(found, url).toEqual({ sideways: false, font: true });
  }
}, 60_000);

test("a page loads the second file of a font only when it has a rare character", async () => {
  await open("/");
  // How many font files are loaded once the page has only this text. In bold italics, because its own may have such a character.
  const loaded = (text: string): Promise<number> => view.evaluate(`(document.body.innerHTML = "<b><i>${text}</i></b>", document.body.offsetWidth, document.fonts.ready)
    .then(() => [...document.fonts].filter(({ status }) => status === "loaded").length)`);
  const files = await loaded("a");
  // ⇒ and ├ are in the ranges of both files.
  expect(await loaded("a é ⇒ ├ ạ ※")).toBe(files);
  expect(await loaded("a ∑")).toBe(files + 1);
});

test.each([
  ["a tab", "/guide/text.html", "label[for=quote-html]", "#quote-html + label + div"],
  ["the Markdown of a post", "/blog/markdown.html", "label[for=post-markdown]", "#post-markdown + label + div"],
  ["the list of languages", "/", "[popovertarget=language-list]", "#language-list"],
  ["the menu of the docs", "/guide/start.html", ".kicss-docs-toggle", "#docs-menu"],
  ["a dialog", "/guide/forms.html", "[command=show-modal]", "#delete-report"],
])("%s opens", async (_, url, button, target) => {
  const shows = () => view.evaluate(`document.querySelector("${target}").checkVisibility()`);
  await open(url);
  expect(await shows()).toBe(false);
  await view.scrollTo(button);
  await view.click(button);
  expect(await shows()).toBe(true);
});

test("what is in a details ends where the text does", async () => {
  await open("/");
  await view.resize(360, 720);
  const ends: number[] = await view.evaluate(`(() => {
    const inside = ["<p>Text</p>", "<input>", "<textarea></textarea>", "<table><tr>" + "<td>A wide cell</td>".repeat(9) + "</tr></table>"];
    document.body.innerHTML = "<main>" + inside.map((html) => "<details open><summary>More</summary>" + html + "</details>").join("") + "</main>";
    const { right } = document.querySelector("main").getBoundingClientRect();
    return [...document.querySelectorAll("details > :last-child")].map((element) => Math.round(element.getBoundingClientRect().right - right));
  })()`);
  expect(ends).toEqual([0, 0, 0, 0]);
});

test("on a phone a wide formula scrolls, a video keeps its ratio, and focus shows on a linked picture", async () => {
  await open("/");
  await view.resize(360, 720);
  const found = await view.evaluate(`(() => {
    const math = '<math display="block"><mrow>' + "<mi>abc</mi><mo>+</mo>".repeat(30) + "</mrow></math>";
    // As KaTeX writes it: in MathML alone, and in its default, where the text beside the MathML is what shows.
    const katex = '<span class="katex">' + math + "</span>";
    const both = '<span class="katex-display" style="display: block; white-space: nowrap">' + "abc+".repeat(60) + "</span>";
    document.body.innerHTML = "<p>" + [math, katex, both].join("</p><p>") + '</p><iframe width="560" height="315"></iframe><a href="/"><img alt="A picture"></a>';
    document.querySelector("a").focus({ focusVisible: true });
    const { width, height } = document.querySelector("iframe").getBoundingClientRect();
    return {
      sideways: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      scrolls: [...document.querySelectorAll("p:has(math), .katex-display")].map((element) => element.scrollWidth > element.clientWidth),
      ratio: (width / height).toFixed(2),
      outline: getComputedStyle(document.querySelector("img")).outlineStyle,
    };
  })()`);
  expect(found).toEqual({ sideways: false, scrolls: [true, true, true], ratio: "1.78", outline: "solid" });
});

test("a menu in Japanese keeps its words whole beside wide text", async () => {
  await open("/ja/guide/start.html");
  await view.resize(700, 720);
  const lines: number[] = await view.evaluate(`(() => {
    document.documentElement.style.setProperty("--kicss-measure", "100ch");
    return [...document.querySelectorAll(".kicss-docs-nav a")].map((link) => new Set([...link.getClientRects()].map(({ top }) => top)).size);
  })()`);
  expect(Math.max(...lines)).toBe(1);
});

test.each(["", "more"])("what is disabled looks different, and every disabled button the same, with data-contrast=\"%s\"", async (contrast) => {
  await open("/");
  const look = (html: string): Promise<{ color: string; border: string; weight: string }> => view.evaluate(`(() => {
    document.documentElement.dataset.contrast = "${contrast}";
    document.body.innerHTML = ${JSON.stringify(html)};
    const { color, borderBlockEndColor: border, fontWeight: weight } = getComputedStyle(document.body.firstElementChild);
    return { color, border, weight };
  })()`);

  for (const tag of ["input", "button"]) {
    const enabled = await look(`<${tag}>`);
    const disabled = await look(`<${tag} disabled>`);
    expect(disabled.color, tag).not.toBe(enabled.color);
    expect(disabled.border, tag).not.toBe(enabled.border);
  }
  const plain = await look("<button disabled>");
  for (const variant of ["primary", "danger"]) expect(await look(`<button data-variant="${variant}" disabled>`), variant).toEqual(plain);
});

test("the text after every example stays on the line grid, in English and Chinese", async () => {
  // A picture has a height of its own, text in another language has taller lines, contents may have an even number of
  // links half a line apart, and a scrollbar takes 6px. Safari sizes the rows of a list box itself.
  const exceptions = ["figure", "language", "toc", "code", "table-wide", "fields-more"];
  const names = readdirSync("examples").filter((file) => file.endsWith(".html")).map((file) => file.replace(".html", ""));
  const examples = names.filter((name) => !exceptions.includes(name));
  const html = examples.map((name) => `<section><p>Before</p>${readFileSync(`examples/${name}.html`, "utf8")}<p>After</p></section>`).join("");

  await open("/");
  await view.resize(1280, 720);
  for (const lang of ["en", "zh-Hans"]) {
    // How far each last paragraph is from a line, in pixels.
    const off: number[] = await view.evaluate(`(() => {
      document.documentElement.lang = "${lang}";
      document.body.innerHTML = ${JSON.stringify(html)};
      const line = parseFloat(getComputedStyle(document.documentElement).lineHeight);
      return [...document.body.children].map((section) => {
        const top = section.lastElementChild.getBoundingClientRect().top - section.getBoundingClientRect().top;
        return Math.abs(top - Math.round(top / line) * line);
      });
    })()`);
    expect(off).toHaveLength(examples.length);
    expect(examples.filter((_, i) => off[i] > 0.1), lang).toEqual([]);
  }
});
