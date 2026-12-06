import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Last $100: 40 lb rice ($28), 10 lb dry beans ($14), 2 dozen eggs ($7), $31 bus card, $12 laundromat, $8 haircut — Monday's interview; I want to walk in looking like the job is already mine.";

const length = [...LINE].length;

if (length < 1 || length > 280) {
  throw new Error(`entry must be 1..280 code points, got ${length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be whitespace-only");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");

console.log(LINE);
console.log(`length: ${length}`);
