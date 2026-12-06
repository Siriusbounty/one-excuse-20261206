// One Line, One Excuse — entry program (program/v1 harness).
//
// Writes a single funny sentence to /output/entry.txt: an excuse for a
// game studio that delayed its biggest game yet again.
//
// The line: the final boss has unionized, and after reading his
// grievances the studio has decided to side with him. A studio
// statement quietly falling apart — the absurd step one further.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "We're delaying the game again because the final boss has unionized, and after reading his grievances we have decided to side with him.";

// Word-count sanity: a one-breath line should stay short enough to
// repeat to a friend — roughly a dozen to thirty words. Ours is 24
// words, in the pocket for a single spoken sentence.
const words = LINE.split(/\s+/).filter(Boolean);
if (words.length < 5 || words.length > 40) {
  throw new Error(`unexpected word count ${words.length} for a one-line excuse`);
}

// The gate also rejects whitespace-only text and embedded newlines:
// one line means one line, no line breaks, no leading/trailing space.
if (LINE.trim() !== LINE || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

// Gate guard: the entry must be UTF-8 text of 1–200 characters.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry length ${LINE.length} is outside the 1–200 char gate`);
}

// One clean sentence: exactly one sentence-terminating period, as the
// final character, and no other sentence-ending punctuation inside.
const terminators = LINE.match(/[.!?]/g) ?? [];
if (terminators.length !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending with a period");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${LINE.length} chars)`);
