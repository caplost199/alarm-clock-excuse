import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I rang at 7:00, you snoozed me nine times, then threw me across the room — congratulations, you didn't oversleep, you bullied your only employee into quitting.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`Entry must be 1-200 characters, got ${line.length}.`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be exactly one line.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(`Wrote ${line.length}-character entry to ${join(outputDir, "entry.txt")}`);
