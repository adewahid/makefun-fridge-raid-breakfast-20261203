import { mkdirSync, writeFileSync } from "node:fs";

// Fridge Raid Breakfast: The $5 Student Recipe.
// One complete 10-minute, high-protein breakfast from a basic student fridge.
// Writes the recipe text to /output/entry.txt (gate: 1-1000 UTF-8 chars).

const recipe = `The 38g Dorm Melt: Cheesy Cottage-Cheese Scramble on Toast
10 minutes | one pan | about $2.80 | serves 1

Ingredients
- 2 eggs
- 100g cottage cheese
- 30g grated cheddar
- 2 slices bread
- 1 small handful frozen spinach (40g)
- 1 tsp butter
- Pinch of chilli flakes, salt and black pepper
- Hot sauce, to serve

Steps
1. Toast the bread. Melt the butter in a pan over medium heat and cook the spinach for 1 minute until wilted.
2. Beat the eggs with the cottage cheese, salt and pepper, then pour into the pan.
3. Stir gently for about 2 minutes until soft, creamy curds form, then fold in half the cheddar.
4. Pile the scramble onto the toast, scatter over the rest of the cheddar and the chilli flakes, and add hot sauce. Eat at once.

Protein: about 38g per serving (eggs 12g + cottage cheese 11g + cheddar 7g + bread 8g).`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe + "\n", "utf8");

// The gate seals entry.txt at 1-1000 UTF-8 characters; fail loudly instead
// of shipping an entry the scorer would list as invalid.
if (recipe.length < 1 || recipe.length > 1000) {
  throw new Error(`entry is ${recipe.length} characters, outside the 1-1000 gate`);
}
console.log(`Wrote /output/entry.txt (${recipe.length} characters).`);
