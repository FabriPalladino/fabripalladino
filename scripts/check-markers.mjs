// Fails while a post still holds a draft marker: `[bridge: …]` (a sentence the
// assistant wrote) or `[missing: …]` (a gap to fill). See docs/voice-guide.md.
// Usage: node scripts/check-markers.mjs [folder]   (default: src/blog)
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const MARKER = /\[(bridge|missing): /;
const folder = process.argv[2] ?? "src/blog";

// Blank out inline code so a marker quoted as code is not counted.
const withoutInlineCode = (line) => line.replace(/`[^`]*`/g, "");

const findings = [];
for (const name of readdirSync(folder).sort()) {
  if (!name.endsWith(".md")) continue;
  const file = path.join(folder, name);
  let fence = null;
  readFileSync(file, "utf8")
    .split("\n")
    .forEach((line, index) => {
      const opening = line.match(/^\s*(```+|~~~+)/);
      if (opening) {
        if (fence === null) fence = opening[1][0];
        else if (opening[1][0] === fence) fence = null;
        return;
      }
      if (fence !== null) return;
      if (MARKER.test(withoutInlineCode(line))) {
        findings.push(`${file}:${index + 1}: ${line.trim().slice(0, 100)}`);
      }
    });
}

if (findings.length > 0) {
  console.error(`Draft markers left (${findings.length}):`);
  for (const finding of findings) console.error(`  ${finding}`);
  process.exit(1);
}
console.log("No draft markers in " + folder + ".");
