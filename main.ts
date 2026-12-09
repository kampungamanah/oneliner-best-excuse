import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I missed the deadline because my to-do list formed a union and negotiated weekends, holidays, and a strict no-rushing clause.";

// Guard: a one-liner entry must stay a single non-empty line within the
// bounty's length limit, so fail loudly instead of writing a bad entry.
const MAX_ENTRY_LENGTH = 280;
if (line.trim().length === 0 || line.length > MAX_ENTRY_LENGTH || /[\r\n]/.test(line)) {
  throw new Error(`entry must be one line of 1-${MAX_ENTRY_LENGTH} characters`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
