#!/usr/bin/env node
/**
 * Copy this Git workspace's docs into the mobile hub so the phone UI
 * serves the same files Cursor/agents edit in the repo.
 */
import { mkdirSync, readdirSync, readFileSync, writeFileSync, rmSync, existsSync, statSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const hubRoot = join(__dirname, "..");
const repoRoot = join(hubRoot, "../..");
const outDir = join(hubRoot, "content");

const sources = [
  { dir: join(repoRoot, "docs"), prefix: "docs" },
  { file: join(repoRoot, "README.md"), path: "README.md" },
];

function walk(dir, base, acc = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) walk(full, base, acc);
    else if (/\.(md|txt|json)$/i.test(name)) {
      acc.push({
        full,
        path: relative(base, full).split(sep).join("/"),
      });
    }
  }
  return acc;
}

if (existsSync(outDir)) rmSync(outDir, { recursive: true });
mkdirSync(outDir, { recursive: true });

const files = [];

for (const src of sources) {
  if (src.file) {
    const text = readFileSync(src.file, "utf8");
    const dest = join(outDir, src.path);
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, text);
    files.push({
      path: src.path,
      title: src.path,
      bytes: Buffer.byteLength(text),
    });
  } else {
    for (const f of walk(src.dir, src.dir)) {
      const text = readFileSync(f.full, "utf8");
      const rel = `${src.prefix}/${f.path}`;
      const dest = join(outDir, rel);
      mkdirSync(dirname(dest), { recursive: true });
      writeFileSync(dest, text);
      const title =
        text
          .split("\n")
          .find((l) => l.startsWith("# "))
          ?.replace(/^#\s+/, "")
          .trim() || rel;
      files.push({ path: rel, title, bytes: Buffer.byteLength(text) });
    }
  }
}

files.sort((a, b) => a.path.localeCompare(b.path));

const manifest = {
  generatedAt: new Date().toISOString(),
  workspace: "makoto55879/sample",
  branch: "cursor/ai-ear-inception-390d",
  prUrl: "https://github.com/makoto55879/sample/pull/1",
  repoUrl: "https://github.com/makoto55879/sample",
  note: "This hub mirrors the Git workspace files (not a Pi home folder).",
  files,
};

writeFileSync(join(outDir, "manifest.json"), JSON.stringify(manifest, null, 2));
console.log(`Synced ${files.length} files → apps/workspace-hub/content`);
