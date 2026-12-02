// Pitch a Game in One Line — entry for u-shino-pitch-a-game-in-one-line-a0014c57
// Writes one original game pitch (1-140 chars) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "In 'Wormhole Janitor', you mop up after time travelers — scrub one paradox off the floor and the customer you served un-dies at your table.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(`Wrote ${PITCH.length} chars to /output/entry.txt`);
