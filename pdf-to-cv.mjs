#!/usr/bin/env node
// Convert a PDF resume to a starter cv.md file.
// Usage: node pdf-to-cv.mjs <input.pdf> [output.md]
// Default output: cv.md (writes alongside the input filename if a path is given).
//
// Extraction uses pdfminer.six's pdf2txt.py if available, falling back to
// poppler's pdftotext. Design-heavy PDFs (Canva, etc.) often lose section
// breaks during extraction — review and clean the output manually.

import { execSync, spawnSync } from "node:child_process";
import { existsSync, writeFileSync } from "node:fs";
import { basename, resolve } from "node:path";

const [, , inputArg, outputArg] = process.argv;

if (!inputArg) {
  console.error("Usage: node pdf-to-cv.mjs <input.pdf> [output.md]");
  process.exit(1);
}

const input = resolve(inputArg);
const output = resolve(outputArg ?? "cv.md");

if (!existsSync(input)) {
  console.error(`Input not found: ${input}`);
  process.exit(1);
}

function which(cmd) {
  const r = spawnSync("sh", ["-c", `command -v ${cmd}`], { encoding: "utf8" });
  return r.status === 0 ? r.stdout.trim() : null;
}

function tryRun(cmd) {
  const r = spawnSync("sh", ["-c", cmd], { encoding: "utf8" });
  return r.status === 0 ? r.stdout : null;
}

function extract(pdfPath) {
  const quoted = JSON.stringify(pdfPath);
  const candidates = [
    `pdftotext -layout ${quoted} -`,
    `pdf2txt.py ${quoted}`,
    `PYENV_VERSION=kagea pdf2txt.py ${quoted}`,
    `python3 -m pdfminer.high_level ${quoted}`,
  ];
  for (const cmd of candidates) {
    const out = tryRun(cmd);
    if (out) return out;
  }
  console.error(
    "No PDF extractor found. Install one of:\n" +
      "  brew install poppler            # provides pdftotext\n" +
      "  pip install pdfminer.six        # provides pdf2txt.py",
  );
  process.exit(1);
}

const raw = extract(input).trim();
const header = `<!-- generated from ${basename(input)} by pdf-to-cv.mjs — clean up before use -->\n\n`;
writeFileSync(output, header + raw + "\n");
console.log(`Wrote ${output} (${raw.length} chars). Review and edit manually.`);
