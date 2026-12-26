/**
 * Perfect Bowl of Ramen — one-line recipe entry (make.fun, program/v1)
 *
 * The whole entry is a single sentence. This module assembles that
 * sentence, persists it for the judge, and echoes it to the console.
 */
import { mkdirSync, writeFileSync } from "node:fs";

/** Directory the judge reads the finished entry from. */
const OUTPUT_DIRECTORY = "/output";
const ENTRY_FILENAME = "entry.txt";

/**
 * Build the recipe sentence.
 * Order matters: aromatics first, broth second, noodles in the broth,
 * toppings last — exactly how the bowl is cooked and served.
 */
function composeRamenRecipe(): string {
  const aromatics = "Sizzle garlic, ginger and chilli in sesame oil";
  const broth = "add 700ml chicken stock, 1 tbsp soy and 1 tsp miso, simmer 5 minutes";
  const noodles = "cook 85g noodles in it 3 minutes";
  const topping = "top with a 6.5-minute egg and spring onion";
  return [aromatics, broth, noodles, topping].join(", ") + ".";
}

/** Save the entry for judging; a missing /output must not lose it. */
function persistEntry(recipeText: string): void {
  try {
    mkdirSync(OUTPUT_DIRECTORY, { recursive: true });
    writeFileSync(`${OUTPUT_DIRECTORY}/${ENTRY_FILENAME}`, recipeText + "\n", "utf8");
  } catch {
    // Fall through: stdout below still delivers the same line.
  }
}

// Entry point: compose once, then hand the same text to both sinks.
const finishedBowl: string = composeRamenRecipe();
persistEntry(finishedBowl);
process.stdout.write(finishedBowl + "\n");
