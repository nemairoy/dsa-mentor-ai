import { buildCatalog, writeDerived } from "./content-catalog.mjs";

const { index } = await buildCatalog();
await writeDerived("search-index", index);
console.log("Indexed %d lessons in %d chapters.", index.totalLessons, index.totalChapters);
