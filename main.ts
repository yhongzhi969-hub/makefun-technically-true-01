// One late excuse, carried most of the way by the planet itself.
// Earth really does orbit the Sun at over 100,000 km/h, so the
// only part of the journey left to apologise for is the walking —
// which, to be fair, is also the only part that went wrong.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I'm late: Earth carried me around the Sun at over 100,000 km/h all morning; I only handled the last ten minutes myself, and that's where it went wrong.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
console.log(excuse);
