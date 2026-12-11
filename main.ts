// The Funniest One-Line Excuse for Being Late
// make.fun competition: u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010
// Writes exactly one line of text (max 120 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The excuse: dry, specific, and surprising — a goose, a shoe, and a
// hostage negotiation, instead of the generic "traffic was bad".
const EXCUSE =
  "I was on time until a goose stole my shoe, and the ransom talks took twenty minutes.";

// The gate only accepts 1-120 characters on exactly one line: refuse to
// write anything that would fail it, instead of submitting a bad entry.
if (EXCUSE.length < 1 || EXCUSE.length > 120 || EXCUSE.includes("\n")) {
  throw new Error(`Excuse is ${EXCUSE.length} chars / not one line; refusing to write.`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, EXCUSE, "utf8");
console.log(`Wrote ${EXCUSE.length} characters to ${outDir}/entry.txt`);
