// Writes the competition entry for make.fun's "The Mosquito That Found You at 3 A.M.: One Line".
const fs = process.getBuiltinModule("node:fs") as typeof import("node:fs");
const path = process.getBuiltinModule("node:path") as typeof import("node:path");

const MAX_LENGTH: number = 100;
const ENTRY: string =
  "3 a.m., the bedroom bookshelf: I bit your forehead while your audiobook kept reading to us both.";

if (ENTRY.length === 0 || [...ENTRY].length > MAX_LENGTH) {
  throw new Error(
    `Entry must be non-empty and at most ${MAX_LENGTH} characters (got ${[...ENTRY].length}).`,
  );
}

const outputPath: string =
  process.platform === "win32" ? "C:\\output\\entry.txt" : "/output/entry.txt";

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, ENTRY, { encoding: "utf8" });
