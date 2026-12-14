// The Honest Excuse — one line, 1-280 chars, written to /output/entry.txt.
//
// Joke mechanism: the excuse admits the work was done on time, then
// confesses the delay was pure file-hunting. The named artifact
// (FINAL_v9_REAL.xlsx) is the specific detail that makes it believable —
// everyone has lost a file behind a name like that. The closing beat is
// a new event (the Friday tab hunt), not a summary or an apology tour.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Ordered beats. Each one does exactly one job:
//   apology  — owns the lateness up front, no deflection
//   alibi    — the work genuinely existed, finished Thursday
//   reversal — Friday was spent hunting one browser tab
//   artifact — the filename that proves the whole confession
interface Beat {
  name: "apology" | "alibi" | "reversal" | "artifact";
  text: string;
}

const BEATS: readonly Beat[] = [
  { name: "apology", text: "Sorry it's late —" },
  { name: "alibi", text: "I finished it Thursday," },
  { name: "reversal", text: "then spent Friday hunting the one tab where I'd saved it as" },
  { name: "artifact", text: "FINAL_v9_REAL.xlsx." },
];

function buildLine(beats: readonly Beat[] = BEATS): string {
  return beats.map((beat) => beat.text).join(" ");
}

// Gate checks, evaluated in order; the first failure aborts the write.
const CHECKS: ReadonlyArray<{ ok: (line: string) => boolean; message: (line: string) => string }> = [
  {
    ok: (line) => line.length >= 1 && line.length <= 280,
    message: (line) => `entry must be 1-280 chars, got ${line.length}`,
  },
  {
    ok: (line) => !/[\r\n]/.test(line),
    message: () => "entry must be a single line",
  },
  {
    ok: (line) => line === line.trim(),
    message: () => "entry must not have leading/trailing whitespace",
  },
];

function validate(line: string): void {
  for (const check of CHECKS) {
    if (!check.ok(line)) throw new Error(check.message(line));
  }
}

function main(): void {
  const line = buildLine();
  validate(line);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

main();
