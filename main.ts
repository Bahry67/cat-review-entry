// Cat Review resubmission — make.fun one-liner bounty
// slug: u-azazex-your-cat-s-one-line-review-of-your-life-101bca70
//
// The cat grades its human like a hotel: generous marks for service,
// one star withheld for the vacuum cleaner, whose noise is remembered
// long after the carpet is clean.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "Four stars. Opens my cans, warms my chair, apologizes when I trip him in the dark. Docked one star for the vacuum. Some betrayals echo.";

const LIMIT = 199;

function guard(text: string): string {
  const size = [...text].length;
  if (size < 1 || size > LIMIT) {
    throw new Error(`review length ${size} outside 1..${LIMIT}`);
  }
  if (text.trim() === "") {
    throw new Error("review is blank");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("review must stay on one line");
  }
  return text;
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), guard(REVIEW), "utf8");
console.log("entry.txt written");
