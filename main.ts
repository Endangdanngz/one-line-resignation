import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Effective immediately, I resign — not because I found a better job, but because my houseplant died of neglect, and the cactus has started leaving me notes.";

const outPath = "output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line + "\n", "utf8");
console.log(line);
