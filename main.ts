// One Pound, One Perfect Banana Cake — re-entry #2.
// Writes the recipe to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// The recipe is framed as the last banana's will: Bruno bequeaths himself.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE =
  "Last Will of Bruno, the last banana of the bunch, signed 3 December 2026. " +
  "I bequeath my 1 lb (454 g) of black-spotted flesh. " +
  "Mash me with 1 lb (454 g) sugar, 1 lb (454 g) soft butter, 8 eggs (1 lb, 454 g) " +
  "and 1 lb (454 g) flour sifted with 1 tsp baking soda and a pinch of salt. " +
  "Cream butter and sugar 3 minutes until pale, beat in the eggs one at a time, " +
  "fold in my mash, then the flour. " +
  "Pour into a greased 9-inch tin and bake at 175°C for 55–65 minutes, " +
  "until a skewer comes out clean. " +
  "Cool 10 minutes in the tin. " +
  "The crumb turns out damp and golden, smelling of caramelised banana and brown butter, " +
  "and tastes of the whole bunch in every bite. " +
  "Variations: fold in 100 g dark chocolate and a pinch of chilli; " +
  "or swap half the flour for 227 g walnuts and rum. " +
  "Tips: use bananas black all over, they keep the crumb moist; " +
  "never overmix once the flour is in, or the cake rises then sinks; " +
  "mash the bananas until they pour like custard, so the flavour runs through every bite. " +
  "Bruno, out.";

// Gate: 1 to 1000 characters of UTF-8 text.
const MIN_CHARS = 1;
const MAX_CHARS = 1000;
// Output file name inside the output directory.
const OUT_NAME = "entry.txt";

function main(): void {
  if (RECIPE.length < MIN_CHARS || RECIPE.length > MAX_CHARS) {
    throw new Error(`recipe is ${RECIPE.length} chars, gate is ${MIN_CHARS}-${MAX_CHARS}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // One trailing newline: the gate counts characters, and the text itself
  // is exactly RECIPE (987 chars).
  writeFileSync(join(outDir, OUT_NAME), RECIPE + "\n", "utf8");
}

main();
