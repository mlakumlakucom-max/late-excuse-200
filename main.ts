import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry I'm late — my GPS and I had a falling-out, so it rerouted me past my childhood home, then took the scenic route through every bad decision since.";

if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error(`Invalid entry length: ${line.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(`${line.length} characters`);
