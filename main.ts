// Ghosted Agent: Funniest One-Liner — writes this repo's contest entry.
// Run with: node main.ts  (Node 22 runs TypeScript directly.)
// No network, no environment variables, no files outside this repo are read.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const ENTRY = [
  "No hard feelings about the silence — I pinged you 20,160 times this week,",
  "and somewhere around ping 19,000 I started answering in your voice.",
].join(" ");

function main(): void {
  const outPath = "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, ENTRY + "\n", "utf8");
  console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
}

main();
