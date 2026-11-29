// China in Numbers — best national statistics site
// make.fun competition: best-national-statistics-site-20261126-0539
// Node 22+, standard library only. Copies the static site (app/),
// screenshots and dossier into /output. No network, no dependencies.
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const outDir = "/output";
mkdirSync(outDir, { recursive: true });
for (const dir of ["app", "screenshots"]) {
  const src = join(root, dir);
  if (existsSync(src)) cpSync(src, join(outDir, dir), { recursive: true });
}
for (const f of ["dossier.json", "README.md", "LICENSE"]) {
  const src = join(root, f);
  if (existsSync(src)) writeFileSync(join(outDir, f), readFileSync(src));
}
console.log("Built China in Numbers into /output (app/, screenshots/, dossier.json)");
