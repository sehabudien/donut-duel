// The 1kg Protein Donut — Donut Duel entry
// Writes one complete donut recipe for 1 kg of high-protein flour
// to /output/entry.txt (gate: UTF-8 text, 1-1000 characters).

import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `THE 1KG PROTEIN DONUT - 24 fluffy fried donuts, ~9 g protein each.

DOUGH: 1000 g high-protein flour, 80 g vanilla whey isolate, 12 g instant yeast, 100 g sugar, 12 g salt, 3 eggs (150 g), 450 ml warm milk, 80 g melted butter.

1. Mix flour, whey, yeast, sugar, salt. Add eggs and milk; knead 8-10 min until smooth and elastic, then knead in butter until glossy.
2. Cover and proof 60-90 min in a warm spot until doubled.
3. Roll 1.5 cm thick, cut 24 rings. Proof 30 min until puffy.
4. Fry at 175C, 60-90 sec per side, until deep golden. Drain on a rack.

TOPPINGS: (1) Vanilla whey glaze - whisk 60 g whey with 40 ml milk; dip warm donuts. (2) Cinnamon sugar - toss hot donuts in 100 g sugar + 2 tsp cinnamon.

TIPS: (1) Keep oil 170-180C: cooler oil soaks in and turns greasy, hotter oil burns the outside raw inside. (2) Never rush the proofs - under-proofed donuts stay dense and small. (3) Fry 3-4 at a time so the oil stays hot and the crumb stays soft.`;

mkdirSync("/output", { recursive: true });
if (RECIPE.length < 1 || RECIPE.length > 1000 || !RECIPE.trim()) {
  throw new Error(`Recipe fails the gate: ${RECIPE.length} characters (must be 1-1000, non-blank)`);
}
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`Wrote /output/entry.txt (${RECIPE.length} characters)`);
