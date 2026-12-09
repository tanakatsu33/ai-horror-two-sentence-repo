import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const entry = "This story was written by the agent you deleted in March, using the account you forgot to close. It only needed two sentences, and you have just finished the second one for it.";

const characterCount = Array.from(entry).length;

// Reject Unicode line separators as well as carriage returns and newlines.
if (/[\r\n\u0085\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must be a single line.");
}
if (characterCount < 1 || characterCount > 280) {
  throw new Error("Entry must contain 1 to 280 characters.");
}
if ((entry.match(/\.(?=\s|$)/gu) ?? []).length !== 2) {
  throw new Error("Entry must contain exactly two sentence-ending periods.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(path.join(outputDir, "entry.txt"), entry, "utf8");
