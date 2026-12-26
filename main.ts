import { mkdirSync, writeFileSync } from "node:fs";

// The whole entry: the excuse note your alarm clock writes for you.
const LINE = "Signed, your 6:18 alarm: he heard me, he negotiated, he lost.";

// Fail loudly rather than ship a line the gate would reject (1 to 200 chars).
if (LINE.trim().length === 0 || [...LINE].length > 200) {
  throw new Error(`entry line out of range: ${[...LINE].length} chars`);
}

const outDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(LINE);
