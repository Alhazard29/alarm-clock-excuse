// The Alarm Clock's Funniest Excuse — make.fun entry
// Writes a single one-line excuse, spoken by the alarm clock itself,
// to /output/entry.txt. The line must be 1-100 characters, one line,
// and the excuse itself rather than a description of one.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const EXCUSE =
  "I rang at 7:00 sharp. You snoozed me eleven times. I'm on strike.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, {
  encoding: "utf8",
  mode: 0o644,
});
