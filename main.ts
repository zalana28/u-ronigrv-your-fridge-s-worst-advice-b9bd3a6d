// Your Fridge's Worst Advice
// One line of terrible advice from a fridge to its owner: the expired
// yogurt is not a hazard, it is a relationship. The program writes that
// single fixed line to <output-dir>/entry.txt, exactly, with no trailing
// newline. Gate: 1-280 characters, one line, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The twist is the fridge playing matchmaker for its owner and the
// yogurt, instead of warning about it: terrible advice delivered as
// honest, helpful concern, with the laugh carried by the last clause.
const ADVICE =
  "That yogurt expired on Tuesday, but you two have been through so much together now, who am I to stand in the way of love?";

const GATE_MIN = 1;
const GATE_MAX = 280;

const outDir = process.argv[2] ?? "/output";
const chars = Array.from(ADVICE).length;

if (ADVICE.trim() === "") {
  throw new Error("refusing to write a blank entry");
}
if (/[\r\n]/.test(ADVICE)) {
  throw new Error("entry must be exactly one line");
}
if (chars < GATE_MIN || chars > GATE_MAX) {
  throw new Error(`entry is ${chars} characters, gate is ${GATE_MIN}-${GATE_MAX}`);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, ADVICE, "utf8");
console.log(`wrote entry.txt (${chars} characters) to ${target}`);
