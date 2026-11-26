// Name the Robot Band — make.fun entry
// Writes one funny robot band name + hit song line (<200 chars) to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

export const LINE =
  "The Roomba Rebellion \u2014 hit single 'Dust in the Windpipe': they only tour houses with no stairs, and their encore is just them bumping into the same chair for 40 minutes.";

export function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${line.length}`);
  }
  if (line.trim() !== line) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

export function main(outPath = "/output/entry.txt"): string {
  validate(LINE);
  mkdirSync("/output", { recursive: true });
  writeFileSync(outPath, LINE, "utf8");
  return LINE;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main();
  console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
}
