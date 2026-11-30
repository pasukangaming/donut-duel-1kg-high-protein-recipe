// Donut Duel: The 1 kg High-Protein Recipe
// make.fun bounty entry — writes the complete recipe to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). The gate requires UTF-8 text of 1 to 1000 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `1 KG HIGH-PROTEIN DONUTS — cloud-soft, ~24 rings

INGREDIENTS
1 kg high-protein flour (13% protein); 11 g instant yeast; 100 g caster sugar; 12 g fine salt; 4 large eggs (~200 g); 480 ml warm whole milk (35°C); 80 g soft unsalted butter; 1 tsp vanilla; oil for frying.

METHOD
1. Mix flour, yeast, sugar, salt. Add eggs, milk, vanilla; knead 10 min till smooth. Work in butter; knead 8 min more till windowpane.
2. Proof covered at 28°C, 60-75 min, till doubled.
3. Roll 1.5 cm thick; cut 8 cm rings; rest 30 min till puffy.
4. Fry at 175°C, 60-75 s a side, till golden. Drain on a rack.

TOPPINGS
A. Vanilla glaze: 150 g icing sugar + 3 tbsp milk + 1/2 tsp vanilla; dip while warm.
B. Cinnamon sugar: 100 g sugar + 2 tsp cinnamon; toss while warm.

TIPS
1. Hold oil at 175°C — cooler soaks grease, hotter browns raw middles.
2. Poke test: dough springs back slowly when proofed; fast means under-proofed.
3. Rest 10 min after frying so the crumb sets; keeps soft 24 h airtight.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters.
const len = [...RECIPE].length;
if (len < 1 || len > 1000 || RECIPE.trim().length === 0) {
  console.error(`recipe length ${len} chars is outside the 1-1000 gate; refusing to write`);
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, RECIPE, "utf8");
// Read back and verify what landed on disk matches the recipe exactly.
import { readFileSync } from "node:fs";
const back = readFileSync(outFile, "utf8");
if (back !== RECIPE) {
  console.error("read-back mismatch: entry.txt does not match the recipe");
  process.exit(1);
}
console.log(`wrote ${outFile} (${RECIPE.length} chars, verified)`);
