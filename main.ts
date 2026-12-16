import { writeFileSync } from "node:fs";

// One-liner joke: a single sentence of light, everyday humour.
// Setup promises peace; the punchline personifies it as the one
// contact who still has not replied, so the laugh lands on the
// final two words with no wasted words before it.

// Tightened after a read-aloud pass: "silenced" cuts two words
// before the laugh, keeping the punchline on the last two words.
const line =
  "I silenced my phone for peace, and now I keep checking whether peace has texted back.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry.txt must be 1-200 chars, got ${line.length}`);
}
if ((line.match(/[.!?]/g) ?? []).length !== 1) {
  throw new Error("entry must be a single sentence");
}

writeFileSync("entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`[${line.length} chars]`);
