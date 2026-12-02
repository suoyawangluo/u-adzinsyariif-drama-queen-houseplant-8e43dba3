import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The drama queen houseplant's complaint: nine days without water, a will
// drafted on a falling leaf, the ficus inherits everything and the owner
// inherits the guilt. Betrayal, doom, wounded dignity — in one line.
const ENTRY =
  "Day nine without water: I have drafted my will on a falling leaf — the ficus gets everything, and you get the guilt.";

// Gate self-check (kit RULES.txt): entry.txt must be UTF-8 text of 1-140
// characters, not only white space, a single line.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails gate: ${ENTRY.length} chars`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not carry leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars)`);
