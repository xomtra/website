// Typography pass over the built HTML: non-breaking spaces where a line must not break.
// - cs, pl: after one-letter prepositions and conjunctions ("v domě", "w domu"),
//   as Czech and Polish typesetting requires;
// - every language: between a number and the word, unit or sign that follows ("4 GB", "18 %",
//   "15 minut") and inside day-month dates ("14. 10.").
// Only text between tags changes: attributes, <pre>, <code>, <script>, <style> and <textarea>
// stay as they are, so copied commands never contain a non-breaking space.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const NBSP = " ";
const ONE_LETTER = { cs: "kKsSvVzZoOuUaAiI", pl: "aAiIoOuUwWzZ" };
const SKIP = new Set(["pre", "code", "script", "style", "textarea"]);

/** Apply the rules to one text node of a page in language `lang`. */
export function fixText(text, lang) {
  let s = text;
  const letters = ONE_LETTER[lang];
  if (letters) {
    s = s.replace(new RegExp(`(?<=^|[\\s${NBSP}(„“"'«])([${letters}]) (?=\\S)`, "gu"), `$1${NBSP}`);
  }
  s = s.replace(/(?<=\d) (?=[\p{L}%‰°€$£])/gu, NBSP);
  s = s.replace(/(?<=\b\d{1,2}\.) (?=\d{1,2}\.)/gu, NBSP);
  return s;
}

/** Apply the rules to a whole HTML document, leaving tags and skipped elements alone. */
export function fixHtml(html) {
  const lang = /<html[^>]*\blang="([a-z]{2})/i.exec(html)?.[1] ?? "en";
  const parts = html.split(/(<[^>]+>)/);
  const open = [];
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    if (p.startsWith("<")) {
      const m = /^<(\/?)([a-zA-Z][a-zA-Z0-9-]*)/.exec(p);
      if (m && SKIP.has(m[2].toLowerCase())) {
        if (m[1]) open.pop();
        else if (!p.endsWith("/>")) open.push(m[2]);
      }
    } else if (p && open.length === 0) {
      parts[i] = fixText(p, lang);
    }
  }
  return parts.join("");
}

async function* htmlFiles(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* htmlFiles(p);
    else if (e.name.endsWith(".html")) yield p;
  }
}

/** @returns {import("astro").AstroIntegration} */
export default function typo() {
  return {
    name: "xomtra-typo",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        let n = 0;
        for await (const f of htmlFiles(fileURLToPath(dir))) {
          const before = await readFile(f, "utf8");
          const after = fixHtml(before);
          if (after !== before) { await writeFile(f, after); n++; }
        }
        logger.info(`non-breaking spaces set in ${n} pages`);
      },
    },
  };
}
