// Examples are bounded to fit the slide. All state is local to one run.
import { arraySteps } from "./array-steps.mjs";
import { stringSteps } from "./string-steps.mjs";
import { sortSteps } from "./sort-steps.mjs";
import { graphSteps } from "./graph-steps.mjs";

const specs = new Map();
function register(id, run, values, options = {}) {
  const { fields = [], sorted = false, label = "Values", help } = options;
  const low = run === sortSteps ? 0 : -99;
  const hint = help ?? `Enter 1–7 integers from ${low} to 99, separated by commas${sorted ? " in ascending order" : ""}.`;
  specs.set(id, { run, low, sorted, form: { labels: [label, ...fields], values, hint } });
}

const target = { fields: ["Target"] };
const ordered = { ...target, sorted: true };
register("arrays.traversal", arraySteps, ["4, 8, -2, 5"]);
register("arrays.indexing", arraySteps, ["8, 3, 6, 2", "2"], { fields: ["Index"] });
register("arrays.two-pointer", arraySteps, ["1, 3, 5, 8, 12", "11"], ordered);
register("arrays.prefix-sum", arraySteps, ["3, 1, 4, 2", "1", "2"], { fields: ["Left index", "Right index"] });
register("arrays.sliding-window", arraySteps, ["2, 1, 5, 3, 4", "3"], { fields: ["Window size"] });
register("searching.linear-search", arraySteps, ["4, 9, 1, 7", "7"], target);
register("searching.binary-search", arraySteps, ["1, 3, 5, 8, 12", "7"], ordered);
register("searching.lower-bound", arraySteps, ["1, 3, 3, 5, 8", "3"], ordered);
register("searching.upper-bound", arraySteps, ["1, 3, 3, 5, 8", "3"], ordered);
for (const sort of ["bubble-sort", "selection-sort", "insertion-sort"]) {
  register("sorting." + sort, sortSteps, ["5, 1, 4, 2, 1"]);
}
for (const [name, word] of Object.entries({
  "traversal": "studio", "frequency-counting": "banana", "two-pointer": "planet",
  "sliding-window": "abba", "palindrome": "level",
})) {
  register("strings." + name, stringSteps, [word], { label: "Word", help: "Enter 1–8 lowercase letters (a to z)." });
}
for (const name of ["bfs", "dfs"]) {
  register("graph." + name, graphSteps, ["AB, AE, BC, ED, CD", "A"], {
    label: "Undirected edges", fields: ["Start vertex"],
    help: "Enter up to 7 different edges using vertices A–F. Each pair connects two vertices. Neighbors are visited alphabetically.",
  });
}

export function exampleForm(id) {
  return specs.get(id)?.form;
}

const integer = (part) => /^-?\d+$/.test(part);

export function simulate(id, inputs) {
  const spec = specs.get(id);
  if (!spec || inputs.length !== spec.form.labels.length || inputs.some((s) => s.length > 60)) {
    return { error: "Check each field and try again." };
  }
  const [raw, ...params] = inputs.map((s) => s.trim());
  const trace = { layout: "row", directed: false, indexBase: 0, frames: [] };
  const titles = [], readouts = [];
  function record(values, state, title, explanation, readout, edges = []) {
    const nodes = values.map((v, i) => ({ label: String(v), state: state(i) }));
    trace.frames.push({ nodes, explanation, edges });
    titles.push(title);
    readouts.push(readout);
  }

  if (spec.run === stringSteps) {
    if (!/^[a-z]{1,8}$/.test(raw)) return { error: spec.form.hint };
    stringSteps(id, [...raw], record);
  } else if (spec.run === graphSteps) {
    trace.layout = "graph";
    const pairs = raw.toUpperCase().split(",").map((part) => [...part.trim()].sort().join(""));
    const start = params[0].toUpperCase();
    if (pairs.length > 7 || pairs.some((p) => !/^[A-F]{2}$/.test(p) || p[0] === p[1])) {
      return { error: "Use 1–7 pairs of different letters A–F, such as AB, BC, AD." };
    }
    if (new Set(pairs).size !== pairs.length) return { error: "Remove duplicate edges. AB and BA are the same edge." };
    if (!/^[A-F]$/.test(start) || !pairs.join("").includes(start)) return { error: "Start at one of the vertices in your edges." };
    graphSteps(id, pairs, start, record);
  } else {
    const parts = raw.split(",").map((v) => v.trim());
    const values = parts.map(Number);
    if (parts.length > 7 || !parts.every(integer) || values.some((n) => n < spec.low || n > 99)) {
      return { error: spec.form.hint };
    }
    if (spec.sorted && values.some((n, i) => i > 0 && n < values[i - 1])) {
      return { error: "This algorithm needs sorted values. Put the smallest first. Equal neighbors are fine." };
    }
    const [first, second] = params.map(Number);
    if (id === "arrays.indexing") {
      if (!integer(params[0]) || first < 0 || first >= values.length) {
        return { error: "Choose an index from 0 to " + (values.length - 1) + "." };
      }
    } else if (id === "arrays.prefix-sum") {
      if (!params.every(integer) || first < 0 || second < first || second >= values.length) {
        return { error: `Use inclusive indices with 0 ≤ left ≤ right ≤ ${values.length - 1}.` };
      }
    } else if (id === "arrays.sliding-window") {
      if (!integer(params[0]) || first < 1 || first > values.length) {
        return { error: `Window size must be a whole number from 1 to ${values.length}.` };
      }
    } else if (params.length && (!integer(params[0]) || Math.abs(first) > 999)) {
      return { error: "Enter a whole number from -999 to 999 for the target." };
    }
    if (spec.run === sortSteps) {
      trace.layout = "bars";
      sortSteps(id, values, record);
    } else {
      arraySteps(id, values, first, second, record);
    }
  }
  return { trace, titles, readouts };
}
