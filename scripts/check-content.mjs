#!/usr/bin/env node
// Lists every {{PLACEHOLDER}} and REPLACE marker left in src/content, with
// file and line, so you can see what is still unfilled before deploying.
// Exits 1 when anything is left, so it can gate a CI step if you want.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = join(import.meta.dirname, "..");
const dir = join(root, "src", "content");
const pattern = /\{\{[^}]+\}\}|\bREPLACE\b/g;

function walk(path) {
  return statSync(path).isDirectory()
    ? readdirSync(path).flatMap((name) => walk(join(path, name)))
    : [path];
}

let total = 0;
for (const file of walk(dir)) {
  if (file.endsWith("types.ts")) continue;
  const lines = readFileSync(file, "utf8").split(/\r?\n/);
  lines.forEach((line, i) => {
    const hits = line.match(pattern);
    if (!hits) return;
    total += hits.length;
    const rel = relative(root, file).replaceAll("\\", "/");
    console.log(`${rel}:${i + 1}  ${[...new Set(hits)].join(" ")}`);
  });
}

if (total === 0) {
  console.log("No placeholders left in src/content.");
} else {
  console.log(`\n${total} placeholder(s) left. Lines built in a loop stand for several entries.`);
  process.exitCode = 1;
}
