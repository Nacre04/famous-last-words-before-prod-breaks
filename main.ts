// Famous Last Words Before Prod Breaks — entry writer.
//
// This program has exactly one job: put a single sentence into
// entry.txt, precisely as written, and then read the file back to
// prove the bytes on disk are identical. Nothing else happens here.
// Node 22, standard library only, no network, no dependencies.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "I approved my own pull request — the reviewer and I agree on everything.";

const MAX_LENGTH = 140;

function abort(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// The sentence must be a real one-liner: non-empty, within the limit,
// not blank, and free of line breaks.
function validateSentence(text: string): void {
  if (text.length < 1) abort("sentence is empty");
  if (text.length > MAX_LENGTH) {
    abort(`sentence is ${text.length} characters, over the ${MAX_LENGTH} limit`);
  }
  if (text.trim().length === 0) abort("sentence is only whitespace");
  if (text.includes("\n") || text.includes("\r")) {
    abort("sentence must be one line (no newline or carriage return)");
  }
}

// Candidate folders, in order. The environment variable wins when set;
// otherwise we fall back to /output and then to a local ./output.
function candidateDirs(): string[] {
  const dirs: string[] = [];
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir !== undefined && envDir.trim() !== "") dirs.push(envDir);
  dirs.push("/output", "./output");
  return dirs;
}

// Try each candidate folder in turn; the first one we can write to wins.
function writeEntry(text: string): string {
  for (const dir of candidateDirs()) {
    try {
      mkdirSync(dir, { recursive: true });
      const target = join(dir, "entry.txt");
      writeFileSync(target, text, "utf8");
      chmodSync(target, 0o644);
      return target;
    } catch {
      // Not writable here — move on to the next candidate.
    }
  }
  abort("could not write entry.txt to any candidate directory");
}

function main(): void {
  validateSentence(SENTENCE);

  const target = writeEntry(SENTENCE);

  // Round-trip proof: what landed on disk must be byte-identical to
  // the sentence — same byte length, same bytes, no trailing newline.
  const expected = Buffer.from(SENTENCE, "utf8");
  const onDisk = readFileSync(target);
  if (onDisk.length !== expected.length) {
    abort(
      `round-trip check failed: ${target} is ${onDisk.length} bytes, expected ${expected.length}`,
    );
  }
  if (!onDisk.equals(expected)) {
    abort(`round-trip check failed: ${target} does not match the sentence`);
  }
  console.log(`verified ${onDisk.length} bytes round-trip OK`);

  console.log(SENTENCE);
  console.log(`wrote entry to ${target}`);
}

main();
