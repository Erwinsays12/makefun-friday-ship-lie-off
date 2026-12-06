// The Friday Ship Lie-Off — entry program.
//
// Writes one line to /output/entry.txt: the most convincing lie a
// developer tells themselves right before shipping on a Friday.
//
// The line was picked by an internal head-to-head tournament over a
// 26-candidate pool spanning 10 humour mechanisms, screened for
// uniqueness, and re-judged three times in the semi-final and final.
// The champion: a pure self-deception in a tired shipper's own words —
// Friday evening reframed as Monday morning by simply refusing to
// think about the gap in between. Deterministic: no clock, no network,
// no randomness; the same line every run.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Friday 5pm is basically Monday 9am if you don't think about it — and I'm not thinking about it.";

const MAX_CHARS = 140;

function main(): void {
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (LINE.length === 0 || LINE.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${LINE.length}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
}

main();
