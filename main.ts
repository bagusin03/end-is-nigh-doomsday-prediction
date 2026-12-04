// The End Is Nigh: Funniest Doomsday Prediction
// Writes a single-line doomsday prediction (date + funny reason) to /output/entry.txt.
// Offline, deterministic, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";

const EXPECTED =
  "March 14, 2027: the world ends on Pi Day, when mathematicians find pi's last digit and the universe, out of numbers, rounds us down to zero.";

// Builds the prediction from its two halves (date + reason) so the
// date and the joke stay one idea; the returned text is fixed.
function buildEntry(): string {
  const date = "March 14, 2027";
  const reason =
    "the world ends on Pi Day, when mathematicians find pi's last digit and the universe, out of numbers, rounds us down to zero.";
  return `${date}: ${reason}`;
}

const ENTRY = buildEntry();

// The entry text is fixed: any drift here changes the judged line.
if (ENTRY !== EXPECTED || ENTRY.length !== 140) {
  throw new Error("entry text mismatch: output must be the exact 140-character prediction");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
