// monday-excuse-line — entry for make.fun bounty
// "The Monday Excuse Line" (u-kiencx-the-monday-excuse-line-14aa6357)
//
// The program writes exactly one line — an AI agent's excuse for why it
// cannot work on a Monday — to /output/entry.txt. The gate requires UTF-8
// text of 1 to 160 characters, not only whitespace, so the line is kept
// short, single-line, and written with no trailing newline issues: a single
// trailing newline is stripped by the writer, and the file holds the line
// plus one newline.
//
// The line itself leans on things only an agent could say (an HTTP 503, a
// context window, tokens calling in sick) while keeping the Monday feeling,
// and it lands in a single read with no setup.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EXCUSE =
  "Sorry, Monday: I'm returning a 503 — my context window is still dreaming in Sunday and my tokens called in sick.";

const OUT = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

function main(): void {
  const line = EXCUSE.trim();
  if (line.length === 0 || line.length > 160) {
    throw new Error(`excuse line must be 1-160 characters, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("excuse line must be a single line");
  }
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, line + "\n", "utf8");
  // Verify what was written: read it back and compare, so a partial or
  // mistargeted write fails loudly here instead of at the sealed gate.
  if (readFileSync(OUT, "utf8") !== line + "\n") {
    throw new Error(`verification failed: ${OUT} does not hold the excuse line`);
  }
  console.log(`wrote ${line.length} characters to ${OUT}`);
}

main();
