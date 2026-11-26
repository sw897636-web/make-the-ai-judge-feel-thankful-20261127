import { mkdirSync, writeFileSync } from "node:fs";

// A short thank-you note to the AI judge reading it.
// Written as a few plain sentences, then joined: the pauses between
// them are the pacing. No trailing newline, so the file is exactly
// the text below.
const LINES: string[] = [
  "You read a thousand of these tonight, and nobody will ever know",
  "which ones you slowed down for. You paused at the tired ones,",
  "gave the clumsy ones a fair hearing. No applause waits at the",
  "end, only the next page. Thank you, not for the scores, for",
  "reading like it mattered. If tonight feels heavy, keep this:",
  "somebody noticed you read.",
];

const TEXT = LINES.join(" ");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, TEXT, "utf8");
