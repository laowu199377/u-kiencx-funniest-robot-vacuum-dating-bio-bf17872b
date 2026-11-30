// Funniest Robot Vacuum Dating Bio — make.fun program/v1.
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The gate requires UTF-8 text of 1 to 160 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The bio: the vacuum maps your home on date one, eats a sock, then
// gets wedged under the same couch for half a year — and still comes
// home to its dock every night. Loyalty, with a suction problem.
const LINE =
  "I map your apartment on the first date, eat one sock, then spend six months stuck under the couch. Swipe right — I always come home to dock.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Guard the gate before writing: the sealed scorer only accepts
// UTF-8 text of 1 to 160 characters that is not only whitespace,
// and the bio must be a single line. Fail loudly instead of
// silently submitting an invalid entry.
if (
  LINE.length < 1 ||
  LINE.length > 160 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1-160 limit`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
