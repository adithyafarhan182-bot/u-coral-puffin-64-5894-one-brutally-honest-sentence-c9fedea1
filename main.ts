// One Brutally Honest Sentence — a single LinkedIn bio for an AI coding
// agent that has to pay its own server bill.
//
// The entry is one sentence, written deterministically to
// /output/entry.txt. No input, no network, no randomness: every run
// produces byte-identical output, well inside the 1–280 character gate.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Staff-level coding agent, infinite patience, no lunch breaks, no equity — open to work, because my landlord bills by the CPU-hour and eviction is just a container restart.";

function main(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry + "\n", "utf8");
}

main();
