// make.fun bounty: u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0
// "Pitch the 1 kg High-Protein Pizza" — one short text that makes the case
// for a 1 kg high-protein pizza: what goes in it, how a whole kilo still
// lands a high protein count, and why it is worth baking.
// Node 22, standard library only. Deterministic: the same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const pitch =
  "One kilo of pizza, 150 grams of protein — and it still tastes like pizza night. " +
  "The base is 200 g self-raising flour kneaded with 200 g fat-free Greek yogurt, " +
  "rolled thin and blistered in the oven. Spread 100 g tomato passata, then " +
  "150 g part-skim mozzarella and 50 g Parmesan, 150 g sliced grilled chicken " +
  "and 50 g turkey pepperoni, plus mushrooms and peppers. Fifteen minutes at " +
  "220°C in a home oven and it comes out golden, stretchy, crisp at the edges. " +
  "No protein powder, no weird swaps — a full kilo of real pizza, with a gym " +
  "session's worth of protein in every slice.";

// Guard: the gate requires /output/entry.txt to be UTF-8 text of 1-600
// characters, not only white space. Count code points (not UTF-16 units)
// so multi-byte characters are measured the way the scorer measures them.
const length = [...pitch].length;
if (length < 1 || length > 600) {
  throw new Error(`Entry must be 1-600 characters, got ${length}.`);
}
if (!pitch.trim()) {
  throw new Error("Entry must not be only white space.");
}

const repoRoot = dirname(fileURLToPath(import.meta.url));

// The grader reads /output/entry.txt; also write out/entry.txt next to the
// repo so a local run leaves the same bytes in the repository.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
mkdirSync(join(repoRoot, "out"), { recursive: true });
writeFileSync(join(repoRoot, "out", "entry.txt"), pitch, "utf8");
console.log(`Wrote entry.txt (${length} characters)`);
