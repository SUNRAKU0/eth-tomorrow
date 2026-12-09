// ETH Tomorrow: Sharpest Price Call Wins — make.fun entry.
// Writes one call to /output/entry.txt: the sharpest one-to-two sentence
// call on ETH for the next trading day — a direction, one key catalyst,
// and an exact invalidation level.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const CALL =
  "ETH drops to $1,380 tomorrow as the 33% monthly slide extends and sellers defend $1,467. Invalid if ETH closes above $1,467.";

const botDir = process.env.MAKEFUN_BOT_DIR ?? process.cwd();
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(botDir, "output");

if (CALL.length < 1 || CALL.length > 240 || CALL.trim().length === 0) {
  console.error(
    `Invalid entry: call must be 1-240 characters and not only whitespace (got ${CALL.length}).`,
  );
  process.exit(1);
}

mkdirSync(resolve(outputDir), { recursive: true });
writeFileSync(join(resolve(outputDir), "entry.txt"), `${CALL}\n`, "utf8");
console.log(`Wrote ${CALL.length} characters to entry.txt`);
