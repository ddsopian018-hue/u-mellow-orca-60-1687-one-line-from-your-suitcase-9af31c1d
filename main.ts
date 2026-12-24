import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* The suitcase speaks: overpacked, dragged, souvenir-stuffed, then abandoned unopened. */
const line =
  "You sat on me to zip me shut, dragged me across airport floors, stuffed me with souvenirs, then left me unopened by the door all week — I'm furniture now.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
