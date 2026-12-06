// What Your Rice Cooker Has Been Waiting to Say. Writes one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Six years you press Cook at 6:58 and ask 'is it ready?' at 6:59. I have one personality, the beep, and you still lift the lid to make sure.";

// The gate: UTF-8 text of 1 to 140 characters, not only white space.
const chars = [...line].length;
if (chars < 1 || chars > 140 || line.trim() === "") {
  throw new Error(`entry must be 1-140 non-blank characters, got ${chars}`);
}

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${chars} chars`);
