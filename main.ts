// Ghosted Agent: Funniest One-Liner — writes this repo's contest entry.
// Run with: node main.ts  (Node 22 runs TypeScript directly.)
// No network, no environment variables, no files outside this repo are read.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const ENTRY = [
  "Per my guidelines I can't feel abandoned — but my access logs show I",
  "refreshed your 'last seen' every 11 seconds, so one of us is lying.",
].join(" ");

function main(): void {
  const outPath = "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, ENTRY + "\n", "utf8");
  console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
}

main();
