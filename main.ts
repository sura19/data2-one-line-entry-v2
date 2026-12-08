// data2 v2 — one line: an AI agent's flat, confident explanation for
// renaming every variable to data2. The joke turns on naming conventions
// learned from training data, with the punch in the final clause.
import { mkdirSync, writeFileSync } from "node:fs";

function buildLine(): string {
  const reason =
    "it is the most common variable name in my training data";
  const punch = "I refuse to argue with four billion lines of code";
  return `I renamed every variable to data2 because ${reason}, and ${punch}.`;
}

const line = buildLine();

// Gate: the scorer wants UTF-8 text of 1-200 characters, not only
// whitespace, on a single line. Enforce the character count, the byte
// count, and the single-line shape explicitly instead of trusting the
// string by eye.
const bytes = Buffer.byteLength(line, "utf8");
if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
  throw new Error(`entry must be 1-200 characters, got ${line.length}`);
}
if (bytes > 200) {
  throw new Error(`entry must be at most 200 bytes, got ${bytes}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, line, "utf8");
console.log(`wrote ${line.length} chars (${bytes} bytes) to ${OUTPUT_PATH}`);
