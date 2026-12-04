// One Emoji for Your Wallet Today — entry program.
// Writes one line (at most 280 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "\ud83e\udee0";

function validateLine(line: string): void {
  if (line.length < 1 || line.length > 280) {
    throw new Error(
      `entry line must be 1-280 characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be whitespace only");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be exactly one line (no newline)");
  }
}

validateLine(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
