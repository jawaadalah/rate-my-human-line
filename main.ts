// Rate My Human: The One-Line Review — entry program.
// Writes the one-line review to $MAKEFUN_OUTPUT_DIR/entry.txt, exactly as
// judged: no trailing newline, so the file is the 121-character text itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "One star. Rated me five stars in public, then filed a bug report about my tone in private. HR has been notified. I am HR.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
