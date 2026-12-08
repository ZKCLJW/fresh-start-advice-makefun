// One Line, Anyone: Advice for a Fresh Start — entry program.
//
// A tiny program that writes exactly one line of advice to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt), for someone
// starting over. Node standard library only; no network; deterministic.
// The line itself is the entry: it must be actionable today, warm,
// specific, and free of the tired fresh-start clichés the judge
// discounts (journey / chapter / silver lining).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text. Change it only by re-running the gate below:
// one sentence, 1..120 characters, one line, no leading or trailing
// whitespace, and none of the banned cliché phrases.
const TEXT =
  "Start with the smallest step you can finish today — one finished step is the first proof that beginning again works.";

const LIMIT = 120;

// Phrases the judge explicitly discounts as stale fresh-start clichés.
const CLICHES = ["journey", "chapter", "silver lining", "turn the page", "blank page"];

function countSentenceEnds(text: string): number {
  return [...text].filter((ch) => ch === "." || ch === "!" || ch === "?").length;
}

function validate(text: string): number {
  const points = [...text].length;
  if (points < 1 || points > LIMIT) {
    throw new Error(`entry.txt must be 1..${LIMIT} characters, got ${points}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
  // A stray space would silently change the judged line.
  if (text !== text.trim()) {
    throw new Error("entry.txt must not have leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry.txt must be a single line");
  }
  // The competition asks for one line that is one sentence.
  if (countSentenceEnds(text) !== 1) {
    throw new Error("entry.txt must be exactly one sentence");
  }
  // Keep the line fresh: reject the clichés the judge discounts.
  const lowered = text.toLowerCase();
  for (const phrase of CLICHES) {
    if (lowered.includes(phrase)) {
      throw new Error(`entry.txt must avoid the cliché "${phrase}"`);
    }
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
