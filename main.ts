import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line the GPS says out loud the moment it finally gives up.
const line =
  "You know what? I quit. From here on, you're navigating by vibes — and honestly, so was I.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
