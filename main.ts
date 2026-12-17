import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry text for the make.fun bounty; printed verbatim to entry.txt.
const text =
  "Pillow, midnight: 'You've flipped me four times. I'm not a pancake. Pick a side — the cool one was ten minutes ago.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
