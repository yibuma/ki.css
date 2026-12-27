// Makes the font files, and src/fonts.css, which loads them. After a change here, run `bun fonts.ts`, which gets the
// packages itself, then `bun test`, and update the sizes in the docs. It takes Bun 1.5, because older ones read no zip.
import { writeFileSync } from "node:fs";
import fontverter from "fontverter@2.1.0";
import * as harfbuzz from "harfbuzzjs@1.6.4";
import subsetFont from "subset-font@2.10.0";

// Ioskeley Mono by Ahmed Hatem. For a newer release, change the version here.
const release = await fetch("https://github.com/ahatem/IoskeleyMono/releases/download/v2.2.0/IoskeleyMono-Web.zip");
const zip = await new Bun.Archive(await release.blob()).files();

// The text is 400 in light mode and 350 in dark mode, and 700 is bold. A page loads only the faces it uses.
const faces = { SemiLight: 350, SemiLightItalic: 350, Regular: 400, Italic: 400, Bold: 700, BoldItalic: 700 };

// Each font becomes two files: one with these characters, which most pages need, and -More with all others, which a page
// loads only when it has one of them. This is a first choice: if many pages load -More, add what they use here.
const common = [
  "U+0-24F, U+1E00-1EFF", // Latin letters. From 0, or Safari would measure tabs in another font.
  // Accents. Chrome also builds letters from them that the font does not have, such as ạ.
  "U+300-304, U+306-30C, U+30F, U+311, U+31B, U+323-328, U+32D-32E, U+330-331, U+342",
  "U+2000-203B, U+20AC", // Punctuation, ※ and €.
  "U+2190-2199, U+21A9, U+21D2", // Arrows.
  "U+2212, U+221E, U+2248, U+2260-2265", // − ∞ ≈ ≠ ≡ ≤ ≥
  "U+2500, U+2502, U+250C, U+2510, U+2514, U+2518, U+251C, U+2524, U+252C, U+2534, U+253C", // Lines, as in a file tree.
  "U+25B3, U+25BC, U+25CB", // △ ▼ ○, common in Japanese, as is ※.
  "U+FE00", // After a 0, for another form of it.
].join(", ");

const inCommon = new Set<number>();
for (const [, first, last = first] of common.matchAll(/U\+(\w+)(?:-(\w+))?/g)) {
  for (let c = parseInt(first, 16); c <= parseInt(last, 16); c++) inCommon.add(c);
}

let css = "/* Made by fonts.ts: change it there. The paths lead from ki.css, not from here. */\n";
for (const [name, weight] of Object.entries(faces)) {
  const font = Buffer.from(await zip.get(`WOFF2/IoskeleyMono-${name}.woff2`)!.arrayBuffer());
  const all = new harfbuzz.Face(new harfbuzz.Blob(await fontverter.convert(font, "sfnt"))).collectUnicodes();
  // With all accents, because a letter and its accent must be in the same file.
  const rest = [...all].filter((c) => !inCommon.has(c) || /\p{M}/u.test(String.fromCodePoint(c)));
  // Ranges go over gaps of up to 5 characters, to keep the stylesheet short: 26B-26D-273 becomes 26B-273.
  const ranges = rest.map((c, i) => (c - rest[i - 1] <= 6 ? "-" : ", U+") + c.toString(16)).join("").slice(2).replace(/-[^,]+-/g, "-").toUpperCase();
  // Where both ranges have a character, the last rule wins, so the common ones come last.
  for (const [file, characters, range] of [[`${name}-More`, rest, ranges], [name, inCommon, common]] as const) {
    const path = `fonts/ioskeley-mono/IoskeleyMono-${file}.woff2`;
    writeFileSync(path, await subsetFont(font, String.fromCodePoint(...characters), {
      keepFeatures: ["ccmp", "locl", "mark", "mkmk", "zero"], // They place accents and draw the slashed zero. No ligatures.
      preserveNameIds: [14], // The address of the license.
      notdefOutline: true, // The box that stands for a character no font has.
    }));
    // fallback waits 0.1s for the font, enough for a cached one, so a page does not redraw its text when it is loaded
    // again. font-size-adjust would also keep the lines of a first visit, but in Safari it shrinks emoji to less than half.
    css += `
@font-face {
  font-family: "Ioskeley Mono";
  font-style: ${name.endsWith("Italic") ? "italic" : "normal"};
  font-weight: ${weight};
  font-display: fallback;
  src: url("${path}") format("woff2");
  unicode-range: ${range};
}
`;
  }
}
writeFileSync("src/fonts.css", css);
