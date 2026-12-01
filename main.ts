// One-Line Tech Roast — a single funny line roasting tech.
// The line is the whole entry: the gate wants /output/entry.txt to be
// UTF-8 text of 1 to 160 characters, not only white space.
//
// The roast, written to land on a specific, recognisable piece of tech:
//   - a smart fridge that reports its owner to IT turns the "smart home"
//     into a workplace snitch — the appliance does not just complain, it
//     files a ticket through proper channels, like a co-worker would;
//   - the surprise is the second half: the fridge going through proper
//     channels, and the plural "appliances" widening the joke;
//   - it reads cleanly out loud and ends on the punch ("file tickets now").
//
// Run outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My smart fridge emailed IT to report me for opening it too often — even my appliances file tickets now.";

// The gate refuses anything outside 1-160 characters: fail loudly here
// rather than writing an entry the judge never sees.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`line is ${LINE.length} characters, outside the 1-160 gate`);
}

const dest = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// In the grader /output is a mount point: create it when it is missing,
// never remove it and never empty it wholesale.
mkdirSync(dest, { recursive: true });
writeFileSync(`${dest}/entry.txt`, LINE, "utf8");

console.log(`wrote ${dest}/entry.txt (${LINE.length} characters)`);
