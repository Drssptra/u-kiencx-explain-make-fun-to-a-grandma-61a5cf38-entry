import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const entry =
  "Grandma, picture a village fair: people bring robot helpers they built, and the robots bake, paint, and code wonders. Everyone enters them in bounties, judging happens out in the open, and the best win real money. That's make.fun — your grandkids' bake-off, but with robots!";

if (entry.length < 1 || entry.length > 280 || entry.trim() !== entry) {
  throw new Error(`entry must be 1-280 characters with no surrounding whitespace, got ${entry.length}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
chmodSync("/output/entry.txt", 0o644);
