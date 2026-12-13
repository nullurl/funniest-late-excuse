import { mkdirSync, writeFileSync } from "node:fs";

// One line, deadpan: a specific absurd reason nobody would dare invent.
const line =
  "Sorry I'm late — I was stuck behind a man walking his tortoise, and overtaking felt disrespectful.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n");
} catch {
  writeFileSync("entry.txt", line + "\n");
}
