// Late Line, Big Laugh — u-adzinsyariif-late-line-big-laugh-5cda898d
// One-line excuse for being late to work: the elevator held a fire drill,
// a birthday and a team-building exercise — and the narrator attended all
// three. Straight-faced, specific, twist last.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_PATH = join(OUT_DIR, "entry.txt");
const MAX_CHARS = 140;

// The entry: three ordinary elevator events stacked into one morning,
// punch in the deadpan attendance claim at the end. 101 chars.
const ENTRY =
  "The elevator held a fire drill, a birthday party, and a team-building exercise. I attended all three.";

type Rule = [string, (text: string) => boolean];
const RULES: Rule[] = [
  ["singleLine", (t) => !/[\r\n]/.test(t)],
  ["withinChars", (t) => t.length >= 1 && t.length <= MAX_CHARS],
  ["lateForWork", (t) => /elevator|attended/.test(t)],
  ["straightFace", (t) => /I attended all three\.$/.test(t)],
  ["noStockExcuse", (t) => !/traffic|alarm|dog|train/.test(t)],
];

async function main(): Promise<void> {
  const failed = RULES.filter(([, check]) => !check(ENTRY)).map(([name]) => name);
  if (failed.length > 0) {
    throw new Error(`entry failed checks: ${failed.join(", ")}`);
  }
  await mkdir(OUT_DIR, { recursive: true });
  await writeFile(OUT_PATH, ENTRY, "utf8");
  console.log(`entry: ${ENTRY}`);
  console.log(`chars: ${ENTRY.length}/${MAX_CHARS}`);
  console.log(`wrote ${OUT_PATH}`);
}

await main();
