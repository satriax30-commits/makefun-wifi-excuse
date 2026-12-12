// The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping
//
// Joke design, in my own words:
// - Voice: the router itself is apologizing, first person, like a tired
//   flatmate rather than a status code. "Sorry, I dropped you:" puts the
//   confession up front so the rest can be pure excuse.
// - Concrete detail: a specific number (43 devices) beats "too many
//   devices", and the two culprits are household-real — the neighbour's
//   microwave blasting the 2.4 GHz band, and a smart fridge absurdly
//   live-streaming its leftovers. Both are things a judge can picture.
// - Twist: the list escalates from plausible interference to the router
//   hearing its own funeral, landing the darkest, funniest image in the
//   last clause where a one-liner needs it. No explanation after it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry, I dropped you: between 43 devices, the neighbour's microwave and a fridge live-streaming leftovers, I could hear my own funeral.";

// Gate: /output/entry.txt, UTF-8, 1-200 chars, single line.
function validate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry length ${text.length} outside 1-200 chars`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading/trailing whitespace");
  }
}

validate(ENTRY);

const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

// Write exactly the entry text, no trailing newline.
writeFileSync(outPath, ENTRY, "utf8");

// Read-back self-check: what landed on disk must match byte for byte.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  throw new Error("read-back mismatch: file content differs from entry");
}
validate(back);

console.log(`entry.txt written: ${back.length} chars -> ${outPath}`);
