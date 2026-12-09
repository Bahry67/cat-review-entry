// Cat one-line review entry writer.
//
// The bounty asks for a single line that reads like a cat reviewing
// its human's life. The submission gate is narrow on purpose: the
// text must fit inside a small character budget, stay on one line,
// and contain something besides blank space. Two sentences are fine
// here, so a short verdict followed by the reasoning still passes.

import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY_TEXT: string =
  "Two stars. Works all day to buy food he could hunt in ten minutes, then pays rent on a box smaller than mine and calls it ambition.";

// Gate numbers for this bounty, kept together so the checks below
// read as a plain transcription of the rules.
const GATE = {
  minChars: 1,
  maxChars: 199,
} as const;

// Count Unicode code points rather than UTF-16 units, so an emoji
// or accented letter would still count as a single character.
function countCodePoints(text: string): number {
  return Array.from(text).length;
}

// A stray newline would quietly turn the one-liner into two lines,
// so isolate that check: both Unix and Windows line endings count.
function containsLineBreak(text: string): boolean {
  return text.includes("\n") || text.includes("\r");
}

// Refuse to write anything that would fail the bounty gate. The
// messages name the exact rule that broke so a failed run points
// straight at the problem.
function assertEntryPassesGate(text: string): void {
  const length = countCodePoints(text);

  if (length < GATE.minChars) {
    throw new Error(
      `entry is empty: the gate needs at least ${GATE.minChars} character(s)`,
    );
  }
  if (length > GATE.maxChars) {
    throw new Error(
      `entry runs ${length} characters, past the ${GATE.maxChars}-character ceiling`,
    );
  }
  if (containsLineBreak(text)) {
    throw new Error("entry spills onto more than one line; keep it to a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace; the gate wants actual words");
  }
}

function main(): void {
  assertEntryPassesGate(ENTRY_TEXT);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  fs.mkdirSync(outputDir, { recursive: true });

  const target = path.join(outputDir, "entry.txt");
  fs.writeFileSync(target, ENTRY_TEXT, "utf8");

  console.log(
    `wrote ${countCodePoints(ENTRY_TEXT)} characters to ${target}`,
  );
}

main();
