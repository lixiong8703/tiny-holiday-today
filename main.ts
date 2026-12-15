// Name a Tiny Holiday for Today — make.fun entry.
// Gate: entry.txt must be UTF-8, a single line of 1-140 characters.
//
// An invented holiday for an object nobody celebrates: the chair that
// holds your clothes. The ritual is honest about itself — hang up
// exactly one item, and let tradition bless the rest of the pile.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// 133 characters (script-measured), inside the 140-character gate:
// name, celebration, and the small joke all land in one line.
const LINE =
  "Chairdrobe Appreciation Day: thank the chair holding your clothes, hang up exactly one item, and leave the rest as tradition demands.";

const MAX_CHARS = 140;

// Mirror the sealed gate before writing: UTF-8 text of 1-140 characters,
// not only white space, a single line. Count code points the way the
// gate counts characters. Refuse loudly rather than emit a dead entry.
function assertGate(line: string): void {
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

assertGate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// UTF-8, no trailing newline: entry.txt is exactly the line, byte for
// byte, on every run.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
