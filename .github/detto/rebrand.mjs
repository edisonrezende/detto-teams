// Troca a marca de uma cópia do openmausbot-teams (MIT) para o Detto, no lugar.
// Uso: node rebrand.mjs <pasta>
// Só mexe em texto. Não toca na LICENSE (a atribuição exigida pela MIT) nem em
// nomes técnicos em minúsculas (slugs, chaves, formatos como openmaus.package).
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { extname, join } from "node:path";

const root = process.argv[2];
if (!root) {
  console.error("Uso: node rebrand.mjs <pasta>");
  process.exit(1);
}

const TEXT = new Set([".md", ".json", ".ts", ".tsx", ".mjs", ".js", ".cjs", ".yml", ".yaml", ".txt", ".html", ".css", ".svg"]);
const SKIP_DIRS = new Set([".git", "node_modules", ".next"]);
const SKIP_FILES = new Set(["LICENSE", "package-lock.json"]);

const REPLACEMENTS = [
  ["milind-soni/openmausbot-teams", "edisonrezende/detto-teams"],
  ["https://www.openmausbot.com/download", "https://etto.cc/detto"],
  ["https://www.openmausbot.com", "https://etto.cc/detto"],
  ["https://openmausbot.com", "https://etto.cc/detto"],
  ["openmausbot.com", "etto.cc"],
  ["openmausbot-teams", "detto-teams"],
  ["OpenMausBot", "Detto"],
  ["MausBot", "Detto"],
];

let files = 0, changes = 0;

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    const info = statSync(path);
    if (info.isDirectory()) {
      if (!SKIP_DIRS.has(name)) walk(path);
      continue;
    }
    if (SKIP_FILES.has(name) || !TEXT.has(extname(name).toLowerCase())) continue;
    const before = readFileSync(path, "utf8");
    let after = before;
    for (const [from, to] of REPLACEMENTS) {
      const count = after.split(from).length - 1;
      if (count) {
        changes += count;
        after = after.split(from).join(to);
      }
    }
    if (after !== before) {
      writeFileSync(path, after);
      files += 1;
    }
  }
}

walk(root);
console.log(`marca trocada: ${changes} trechos em ${files} arquivos`);
