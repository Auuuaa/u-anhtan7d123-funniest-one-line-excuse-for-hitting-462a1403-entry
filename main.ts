// Funniest One-Line Excuse for Hitting Snooze
// Writes exactly one English sentence to entry.txt: a sleepy person
// bargaining with their alarm for five more minutes of sleep.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The joke: falling asleep took all night, so five more minutes is
// framed as finally getting to attend the event that effort was for.
const excuse =
  "Five more minutes, please — I spent all night trying to fall asleep, and I'd like to actually attend the event.";

function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry.txt must be 1-200 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only white space");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry.txt must be a single line");
  }
}

checkGate(excuse);

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? scriptDir;

try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
} catch {
  writeFileSync(join(scriptDir, "entry.txt"), excuse + "\n", "utf8");
}

console.log(excuse);
