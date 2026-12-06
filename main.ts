import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARS = 200;

const LINE =
  "All checks are green because the tests only cover the code I wrote, and the code I wrote only does what I told it to. The rest is production's problem now.";

function validate(text: string): void {
  if (text.length === 0) throw new Error("entry must not be empty");
  if (text.includes("\n")) throw new Error("entry must be a single line");
  if (text.trim() !== text) throw new Error("entry must not have leading or trailing whitespace");
  if (text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, over the ${MAX_CHARS} limit`);
  }
}

const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
validate(LINE);
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
