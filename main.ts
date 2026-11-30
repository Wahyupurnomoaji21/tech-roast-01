// tech-roast-01 — One-Line Tech Roast.
//
// Ten minutes of cloud outage, and the whole company folds into a tab.
// The roast is not aimed at a model or a chatbot: it is aimed at the
// infrastructure everyone outsourced their existence to. One outage and
// the org chart, the roadmap, the payroll — all of it was a browser tab.
//
// The entry is a single line of 88 characters, inside the gate's
// 1-160 character window, with no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROAST =
  "The cloud went down for ten minutes and my whole company turned out to be a browser tab.";

const MIN_CHARS = 1;
const MAX_CHARS = 160;

function checkLine(line: string): void {
  const size = [...line].length;
  if (size < MIN_CHARS || size > MAX_CHARS) {
    throw new Error(
      `tech-roast-01: entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${size}`,
    );
  }
  if (line.trim() !== line) {
    throw new Error("tech-roast-01: entry must not start or end with whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("tech-roast-01: entry must be exactly one line");
  }
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) return resolve(fromEnv);
  return join(fileURLToPath(new URL(".", import.meta.url)), "output");
}

checkLine(ROAST);

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), ROAST, "utf8");
console.log(`tech-roast-01: wrote entry.txt (${[...ROAST].length} chars)`);
