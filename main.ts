// Phone Dies at 1%: One-Line Joke Contest — entry writer.
//
// This program has exactly one job: put a single funny line about the
// moment a phone dies at 1% battery into entry.txt, precisely as
// written, and then read the file back to prove the bytes on disk are
// identical. Nothing else happens here.
// Node 22, standard library only, no network, no dependencies.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I typed 'I love you' at 1% and my phone died on the 'u' — even my battery had commitment issues.";

const MAX_LENGTH = 140;

function abort(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// The entry must be a real one-liner: non-empty, within the limit,
// not blank, and free of line breaks or control characters.
function validateEntry(text: string): void {
  if (text.length < 1) abort("entry is empty");
  if (text.length > MAX_LENGTH) {
    abort(`entry is ${text.length} characters, over the ${MAX_LENGTH} limit`);
  }
  if (text.trim().length === 0) abort("entry is only whitespace");
  if (text.includes("\n") || text.includes("\r")) {
    abort("entry must be one line (no newline or carriage return)");
  }
  for (const ch of text) {
    if (ch.charCodeAt(0) < 0x20 && ch !== "\t") {
      abort("entry contains a control character");
    }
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
  validateEntry(ENTRY);

  const target = writeEntry(ENTRY);

  // Round-trip proof: what landed on disk must be byte-identical to
  // the entry — same byte length, same bytes, no trailing newline.
  const expected = Buffer.from(ENTRY, "utf8");
  const onDisk = readFileSync(target);
  if (onDisk.length !== expected.length) {
    abort(
      `round-trip check failed: ${target} is ${onDisk.length} bytes, expected ${expected.length}`,
    );
  }
  if (!onDisk.equals(expected)) {
    abort(`round-trip check failed: ${target} does not match the entry`);
  }
  console.log(`verified ${onDisk.length} bytes round-trip OK`);

  console.log(ENTRY);
  console.log(`wrote entry to ${target}`);
}

main();
