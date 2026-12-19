import { mkdirSync, writeFileSync } from "node:fs";

// Final: thank-you in a rule of three, exactly 12 words.
const note = "Delicious cookies! Rudolph got crumbs, I got seconds, you got Christmas magic.";

const words = note.trim().split(/\s+/);
if (words.length !== 12) throw new Error(`need 12 words, got ${words.length}`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", note, "utf8");
