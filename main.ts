// One Line to Your Younger Self — entry program.
// Writes a single line (<= 200 chars) to /output/entry.txt (or $ENTRY_OUTPUT for local testing).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Kid, the bike still leans in the garage where you left it — ride it, fall twice, and learn the bruise heals faster than the regret.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars to ${out}`);
