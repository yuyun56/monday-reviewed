import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry: a one-line review of Monday, under 200 characters —
// one star, and every complaint earned.
const LINE =
  "★☆☆☆☆ — Monday arrived at 6 a.m. uninvited, drank my coffee, turned one email into four meetings, and left me a five-day week as the tip.";

function main(): void {
  if (LINE.length === 0 || LINE.length > 200) {
    throw new Error(
      `Entry line must be 1-200 characters, got ${LINE.length} characters`
    );
  }
  let outDir = "/output";
  try {
    mkdirSync(outDir, { recursive: true });
  } catch {
    outDir = "output";
    mkdirSync(outDir, { recursive: true });
  }
  writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
  console.log(`wrote ${LINE.length} characters to ${outDir}/entry.txt`);
  const written = readFileSync(`${outDir}/entry.txt`, "utf8");
  if (written !== LINE) {
    throw new Error("read-back mismatch: written entry differs from the line");
  }
  console.log("verified: written file matches the entry line exactly");
}

main();
