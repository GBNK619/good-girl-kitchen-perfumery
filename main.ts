import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
void here;

const ENTRY =
  "Good Girl, inspired — 30.0 g kitchen batch. Weigh: tuberose oil 1.2 g, jasmine sambac oil 1.0 g, coffee oil 0.7 g, cacao absolute 0.6 g, vanilla absolute 0.8 g, almond oil 0.5 g, tonka bean absolute 0.5 g, perfumer's alcohol 24.7 g. 1) Put the seven oils/absolutes in a clean, dry glass bottle on a 0.1 g scale; swirl 1 minute so the florals meet the coffee and cacao first. 2) Add the alcohol slowly down the glass, cap, shake 30 seconds. 3) Macerate 4 weeks in a cool, dark cupboard; shake gently once a day in week 1, then leave it alone. 4) Rest 48 hours, then decant; strain through a coffee filter only if cloudy. Patch test first: one drop inside the elbow, wait 24 hours, and stop if it itches or reddens. Keep away from eyes, flame and children; never drink it. Florals up front, coffee-cacao heart, almond-tonka-vanilla base.";

const EXPECTED_LENGTH = 835;
const REQUIRED_NOTES = [
  "almond",
  "coffee",
  "tuberose",
  "jasmine sambac",
  "tonka bean",
  "cacao",
  "vanilla",
];

function validate(entry: string): void {
  if (entry.length < 1 || entry.length > 1000) {
    throw new Error(`entry length ${entry.length} outside 1..1000`);
  }
  if (entry !== entry.trim()) {
    throw new Error("entry has leading or trailing whitespace");
  }
  if (entry.length !== EXPECTED_LENGTH) {
    throw new Error(
      `entry length ${entry.length} !== expected ${EXPECTED_LENGTH}`,
    );
  }
  const lower = entry.toLowerCase();
  for (const note of REQUIRED_NOTES) {
    if (!lower.includes(note)) {
      throw new Error(`missing required note: ${note}`);
    }
  }
}

validate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars) to ${outputDir}`);
