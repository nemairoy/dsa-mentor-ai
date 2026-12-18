import assert from "node:assert/strict";
import { isDeepStrictEqual } from "node:util";
import { buildCatalog, readDerived } from "./content-catalog.mjs";

const { index, ai, animations, steps } = await buildCatalog();
for (const [name, expected] of Object.entries({ "ai-map": ai, "animation-map": animations, "search-index": index })) {
  const actual = await readDerived(name);
  assert.ok(isDeepStrictEqual(actual, expected), name + " is stale. Run npm run content:generate.");
}
console.log("Validated %d chapters, %d walkthroughs and %d steps.", index.totalChapters, index.totalLessons, steps);
