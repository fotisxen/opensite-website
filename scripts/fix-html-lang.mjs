// The root layout renders <html lang="en"> for every page (Next allows one root
// layout here). After the static export, mark the Greek pages as lang="el" so
// Google and screen readers read them as Greek. Runs as npm "postbuild".
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const OUT = "out";
// Top-level Greek routes outside /el/ (landing pages for Greek searches)
const GREEK_TOP = /^(el|kataskevi-[^/]+|anakataskevi-[^/]+|efcharistoume)(\/|$)/;

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (e.name.endsWith(".html")) yield p;
  }
}

let n = 0;
for await (const file of walk(OUT)) {
  const rel = file.slice(OUT.length + 1).replace(/\\/g, "/");
  if (!GREEK_TOP.test(rel)) continue;
  const html = await readFile(file, "utf8");
  const fixed = html.replace(/<html lang="en"/, '<html lang="el"');
  if (fixed !== html) { await writeFile(file, fixed); n++; }
}
console.log(`fix-html-lang: ${n} Greek pages set to lang="el"`);
