// One-Line Memecoin Pitch — TermsCoin
//
// Entry for make.fun's "One-Line Memecoin Pitch" bounty
// (u-ninetynine99-n-one-line-memecoin-pitch-49a12b45).
//
// The whole entry is one invented coin and one sentence that pitches
// it with a straight face. The program below writes that sentence to
// /output/entry.txt, exactly as the judge will read it.
//
// Why this coin: everybody has clicked "I agree" on terms they never
// read. TermsCoin is the only asset whose holders all signed up the
// same way — without reading a single word. The name and the line need
// each other: the pitch makes no sense for any other coin, and the
// name is only funny once the pitch lands.
//
// Winning-patterns notes (skill makefun-winning-patterns, applied on
// revision): one scene only (holders agreeing without reading), two
// specific numbers as the joke's engine (12,400 holders, 47 pages —
// the joke collapses without them), and the last beat is a reversal
// ("not even page 1" re-reads "agreed to 47 pages" as agreement to
// nothing at all). 83 characters — inside the 82-101 band where the
// top 10 short jokes cluster.
//
// The entry is a fixed string, so the program is deterministic by
// construction: every run writes byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const COIN_NAME = "TermsCoin";
const TICKER = "TERMS";

// One sentence, 83 characters. The gate allows 1–160 characters of
// UTF-8 text, so this sits comfortably inside it with room to spare.
const PITCH =
  "TermsCoin: 12,400 holders agreed to 47 pages of terms nobody read — not even page 1.";

function checkPitch(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`pitch must be 1-160 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("pitch must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("pitch must be a single line");
  }
  if (!text.startsWith(COIN_NAME)) {
    throw new Error(`pitch must lead with the coin name ${COIN_NAME}`);
  }
  // One sentence, not two: exactly one full stop, and it ends the line.
  // A second sentence would split the joke across two beats and break
  // the "one line" the bounty asks for.
  const stops = [...text].filter((ch) => ch === ".").length;
  if (stops !== 1 || !text.endsWith(".")) {
    throw new Error(`pitch must be exactly one sentence, got ${stops} full stops`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
checkPitch(PITCH);
mkdirSync(outputDir, { recursive: true });
writeFileSync(resolve(outputDir, "entry.txt"), PITCH, "utf8");
console.log(`Wrote ${COIN_NAME} ($${TICKER}) pitch (${PITCH.length} chars) to ${resolve(outputDir, "entry.txt")}`);
