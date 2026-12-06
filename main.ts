import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "In Indonesia, a stranger pulls up a plastic stool, hands you sambal that makes your eyes water, and waves off your money.";

function gateCheck(text: string): number {
  const chars = [...text].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`gate: character count ${chars} outside 1-280`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: text is only whitespace");
  }
  return chars;
}

const charCount = gateCheck(LINE);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${outPath} chars=${charCount} bytes=${Buffer.byteLength(LINE, "utf8")}`);
