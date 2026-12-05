// One Line to Your Past Self Before That Trade
// Writes a single line — a warning to my past self, moments before
// the trade I would undo — to the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = new URL(".", import.meta.url).pathname;

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  if (env.startsWith("/")) return env;
  return resolve(ROOT, env);
}

const LINE =
  "Hey — it's you from tomorrow: don't put $50,000 of DOGE on 3x leverage at 2 a.m., the 'dip' has a basement and your stop-loss is already down there.";

const out = outputDir();
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} chars to ${join(out, "entry.txt")}`);
