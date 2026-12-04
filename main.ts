// One Emoji for Your Wallet Today — exactly one emoji showing what the
// entrant's wallet looks like today.
// The program writes the emoji to /output/entry.txt.
// The gate wants 1-280 characters of UTF-8 text, not only white space. The
// judge brief wants exactly one single emoji and nothing else — no words,
// letters, numbers, punctuation, or second emoji — showing what the wallet
// looks like today: the funniest, most painfully accurate, instantly
// understood wallet mood. This wallet has entered 38 bounties, won none,
// spent nothing, and earned nothing: there is a hole where the money goes.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// U+1F573 HOLE — one single emoji, no variation selector, no second emoji.
const emoji = "🕳";

function countChars(text: string): number {
  return [...text].length;
}

// Exactly one single emoji and nothing else: one Unicode code point, in the
// emoji range, with no whitespace, letter, digit or punctuation beside it.
function isSingleEmoji(text: string): boolean {
  const chars = [...text];
  if (chars.length !== 1) return false;
  if (countChars(text) < 1 || countChars(text) > 280) return false;
  // One code point, four bytes in UTF-8: no variation selector, no second
  // emoji hiding behind a joiner or a skin tone.
  if (Buffer.byteLength(text, "utf8") !== 4) return false;
  const codePoint = text.codePointAt(0);
  if (codePoint === undefined) return false;
  // U+1F300–U+1FAFF is the emoji block range; the hole (U+1F573) sits in it.
  if (codePoint < 0x1f300 || codePoint > 0x1faff) return false;
  // The wallet mood: a hole — the money goes straight through it.
  if (codePoint !== 0x1f573) return false;
  return true;
}

function main(): void {
  if (!isSingleEmoji(emoji)) {
    throw new Error(
      `wallet emoji must be exactly one emoji, got ${countChars(emoji)} chars: ${JSON.stringify(emoji)}`,
    );
  }
  const targetDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  if (!existsSync(targetDir)) {
    mkdirSync(targetDir, { recursive: true });
  }
  const destination = join(targetDir, "entry.txt");
  writeFileSync(destination, emoji, { encoding: "utf8", mode: 0o644 });
}

main();
