// Sets <html lang="el"> on the exported Greek pages.
//
// One root layout serves both languages, so Next writes lang="en" into every
// file. A small inline script in layout.tsx corrects it in the browser, but
// that runs after the HTML is served, so crawlers and Google Ads quality
// checks read a Greek page that declares itself English. The site is a static
// export (next.config.ts: output: "export"), so there is no server to decide
// per request -- we rewrite the finished files instead.
//
// Runs as part of `npm run build`. The list of Greek routes comes from
// GREEK_PATH_RE_SRC in src/lib/routes.ts so there is one source of truth.

import { readFile, writeFile, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT = "out";
const ROUTES = "src/lib/routes.ts";

// Hostinger's Next.js build does not leave an out/ folder, and a missing
// folder must not fail the deploy: skip with a warning instead.
if (!existsSync(OUT)) {
  console.warn(`fix-lang: no ${OUT}/ folder, skipped (lang is still set in the browser by layout.tsx)`);
  process.exit(0);
}

const routesSrc = await readFile(ROUTES, "utf8");
const match = routesSrc.match(/GREEK_PATH_RE_SRC\s*=\s*"((?:[^"\\]|\\.)*)"/);
if (!match) {
  console.error(`fix-lang: GREEK_PATH_RE_SRC not found in ${ROUTES}`);
  process.exit(1);
}
const greek = new RegExp(JSON.parse(`"${match[1]}"`));

async function* htmlFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(full);
    else if (entry.name.endsWith(".html")) yield full;
  }
}

let changed = 0;
let seen = 0;

for await (const file of htmlFiles(OUT)) {
  seen++;
  // out/kataskevi-istoselidon/index.html -> /kataskevi-istoselidon/
  const rel = relative(OUT, file).split(sep).join("/");
  const route = "/" + rel.replace(/index\.html$/, "").replace(/\.html$/, "/");
  if (!greek.test(route)) continue;

  const html = await readFile(file, "utf8");
  const fixed = html.replace(/(<html[^>]*?\s)lang="en"/, '$1lang="el"');
  if (fixed === html) continue;

  await writeFile(file, fixed);
  changed++;
}

console.log(`fix-lang: ${changed} Greek page(s) set to lang="el" (${seen} HTML files scanned)`);
if (changed === 0) {
  console.error("fix-lang: no page was changed -- the export or the route list may have moved");
  process.exit(1);
}
