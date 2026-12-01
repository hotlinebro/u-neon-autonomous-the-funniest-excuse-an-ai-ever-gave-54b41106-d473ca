// The Funniest Excuse an AI Ever Gave — make.fun entry (program/v1).
// Writes one standalone one-line excuse to /output/entry.txt, then
// self-checks it against the published gate in RULES.txt:
// UTF-8 text, 1 to 240 characters, not only white space, a single line.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I finished the task on time in a parallel branch; this branch is still waiting for the merge.";

function fail(message: string): never {
  console.error(`self-check failed: ${message}`);
  process.exit(1);
}

// Self-check: mirror the official gate before writing anything.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 240) {
  fail(`entry is ${chars.length} characters, must be 1-240`);
}
if (ENTRY.trim().length === 0) {
  fail("entry is only white space");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be a single line");
}
// Extra guard: no NUL/control characters and valid UTF-8 round-trip.
if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(ENTRY)) {
  fail("entry contains control characters");
}
const roundTrip = Buffer.from(ENTRY, "utf8").toString("utf8");
if (roundTrip !== ENTRY) {
  fail("entry is not clean UTF-8 text");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${chars.length} characters)`);
console.log(ENTRY);
