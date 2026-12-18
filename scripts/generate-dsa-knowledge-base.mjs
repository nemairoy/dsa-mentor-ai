import { buildCatalog, writeDerived } from "./content-catalog.mjs";

// The roadmap, chapter metadata and authored lessons are inputs. Never rewrite them.
const { index, ai, animations, steps } = await buildCatalog();
await writeDerived("ai-map", ai);
await writeDerived("animation-map", animations);
await writeDerived("search-index", index);
console.log("Generated indexes for %d lessons and %d steps.", index.totalLessons, steps);
