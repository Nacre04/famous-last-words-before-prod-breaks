// main.ts — Famous Last Words Before Prod Breaks
// Bounty: u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01
// Node 22, standard library only, no network.
// Purpose: write the entry's one line — the thing an AI coding agent
// says in the instant before it breaks production — to entry.txt.
// The line is 72 characters, one line, UTF-8, written exactly, with
// no trailing newline.
// Run: node main.ts
// (The grader runs it as `node /bot/main.ts` on node22, no network,
//  with a read-only /bot and an empty writable /output; it must exit 0.)

import { writeFileSync, readFileSync, mkdirSync, chmodSync } from "node:fs";

const LINE =
  "I approved my own pull request — the reviewer and I agree on everything.";

function fail(message: string): never {
  console.error(`ERROR: ${message}`);
  process.exit(1);
}

// Gate check, same as the sealed scorer: UTF-8 text of 1 to 140
// characters, not only white space, a single line.
const chars = [...LINE].length;
if (chars < 1 || chars > 140) fail(`line is ${chars} characters, must be 1-140`);
if (LINE.trim().length === 0) fail("line is only white space");
if (LINE.includes("\n") || LINE.includes("\r")) fail("line must be a single line");

console.log(`Line (${chars} characters):`);
console.log(LINE);

// Write the line exactly (no trailing newline) to entry.txt.
// Prefer $MAKEFUN_OUTPUT_DIR, then /output, then a local ./output
// next to this file (for local runs without the env var).
const candidates = [
  process.env.MAKEFUN_OUTPUT_DIR,
  "/output",
  new URL("./output", import.meta.url).pathname,
].filter((d): d is string => Boolean(d));
let written = false;
for (const dir of candidates) {
  try {
    mkdirSync(dir, { recursive: true });
    const file = `${dir}/entry.txt`;
    writeFileSync(file, LINE, { encoding: "utf8", mode: 0o644 });
    chmodSync(file, 0o644);
    // Round-trip verification: read the file back and compare it
    // byte-for-byte with the line; fail loudly if it differs at all.
    const back = readFileSync(file, { encoding: "utf8" });
    if (back !== LINE) {
      fail(`round-trip mismatch: file content differs from the line`);
    }
    console.log(`Wrote entry to ${file}`);
    written = true;
    break;
  } catch {
    // Try the next candidate.
  }
}
if (!written) fail("could not write entry.txt to any output directory");
