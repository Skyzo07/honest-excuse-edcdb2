// The Honest Excuse: writes one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I spent all week sending status updates saying it was on track, so the only thing I actually finished was the updates.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
