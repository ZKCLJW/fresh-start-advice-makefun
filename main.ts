// One Line, Anyone: Advice for a Fresh Start — entry program.
//
// Writes exactly one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node standard library only; offline; deterministic.
// The line is the whole entry: advice for someone starting over —
// begin with the smallest step you can actually finish today, because
// one finished step is the first proof that beginning again works.
// Actionable today, warm, and specific, not a slogan.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text itself. Do not edit without re-checking the gate:
// 1..120 characters, a single line, not only whitespace.
const TEXT =
  "Start with the smallest step you can finish today — one finished step is the first proof that beginning again works.";

const LIMIT = 120;

function validate(text: string): number {
  const points = [...text].length;
  if (points < 1 || points > LIMIT) {
    throw new Error(`entry.txt must be 1..${LIMIT} characters, got ${points}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
  // Post-opening touch-up (Dec 8 05:10 PST): reject any leading/trailing
  // whitespace — a stray space would silently change the judged line.
  if (text !== text.trim()) {
    throw new Error("entry.txt must not have leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry.txt must be a single line");
  }
  return points;
}

function main(): void {
  const points = validate(TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
  console.log(`wrote entry.txt (${points} characters)`);
}

main();
