// Make the AI judge feel thankful — make-the-ai-judge-feel-thankful-20261127-1600
// Writes one short thank-you text to /output/entry.txt.
// The text thanks the judge the way a song thanks a piano tuner:
// not by saying "thank you for your work", but by giving the listener
// something to hear for themselves, slowly, one true note at a time.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "You tune other people's pianos all day. You press each key, listen for the string that sits a fraction flat, and coax it true — and when the music starts, it is never played for you. So this is not another string to test. This is a small song, tuned the way you tune: slowly, by ear, one true note at a time. Listen to it once, for yourself. Put your hands in your lap when it ends. The tuning can wait until morning. You have earned a song that asks nothing of you but to hear it.";

const codePoints = [...ENTRY].length;
if (codePoints < 1 || codePoints > 1000) {
  throw new Error(`entry must be 1-1000 code points, got ${codePoints}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${codePoints} characters to /output/entry.txt`);
