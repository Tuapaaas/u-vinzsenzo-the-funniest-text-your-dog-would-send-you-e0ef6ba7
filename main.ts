// The funniest text a dog would send its owner.
// One line, at most 160 characters, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line: string =
  "Day 12 of your 20-minute errand: I've aged, the mailman fears me, your shoe lives in the yard now. Come home. Bring chicken or don't come home.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
