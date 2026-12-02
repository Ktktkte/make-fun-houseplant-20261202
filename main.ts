import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths relative to this script file, never process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));

// The entry: one line, in the houseplant's own voice, after a week
// without water. The soil has started taking meetings with other owners.
const LINE =
  "Day seven without water, and my soil is now taking meetings with other owners.";

// Validate before writing: one line, 1-140 chars, at most 20 words,
// no leading or trailing whitespace.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}
if (LINE !== LINE.trim()) {
  throw new Error("entry line must not have leading or trailing whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be exactly one line");
}
const words = LINE.trim().split(/\s+/);
if (words.length > 20) {
  throw new Error(`entry line must be at most 20 words, got ${words.length}`);
}

// Write only into MAKEFUN_OUTPUT_DIR (default /output). Never write into
// the script's own directory, and never delete the output directory.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE);

// scriptDir is kept so every path in this program is anchored to this file.
void scriptDir;
