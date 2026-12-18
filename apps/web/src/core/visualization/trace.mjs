// A step and its scene live on the same Markdown line so they stay in sync.
// Prefixes select focus (*), confirmed (+), or excluded (~) nodes.
// Optional @01:3,12 specifies an edge of weight 3 and an unweighted edge.
const layouts = new Set(["row", "row1", "bars", "chain", "tree", "graph", "directed", "stack", "grid"]);
const status = { "*": "focus", "+": "done", "~": "muted" };
const scene = /<!--3d (\w+) ([^<>]+?)-->/g;

export function parseTrace(markdown) {
  const frames = [];
  let layout;
  for (const line of markdown.split(/\r?\n/)) {
    if (!line.includes("<!--3d")) continue;
    const match = /^(\d+)\.\s+(.+?)\s+<!--3d (\w+) ([^<>]+?)-->$/.exec(line.trim());
    if (!match || Number(match[1]) !== frames.length + 1) throw new Error("Invalid walkthrough step: " + line);
    const [, , explanation, kind, raw] = match;
    if (!layouts.has(kind) || (layout && layout !== kind)) throw new Error("Invalid scene layout: " + kind);
    layout = kind;
    const [values, connections, extra] = raw.trim().split("@");
    if (extra !== undefined) throw new Error("Invalid edge list: " + raw);
    const nodes = values.split(/\s+/).map((item) => {
      const state = status[item[0]];
      const label = state ? item.slice(1) : item;
      if (!label || label.length > 9) throw new Error("Invalid node label: " + item);
      return { label, state: state ?? "idle" };
    });
    if (nodes.length > 16) throw new Error("Too many nodes in " + raw);
    const edges = [];
    if (connections !== undefined) {
      const seen = new Set();
      for (const pair of connections ? connections.split(",") : []) {
        const edge = /^([0-9a-f])([0-9a-f])(?::(-?\d{1,3}))?$/.exec(pair);
        if (!edge) throw new Error("Invalid edge: " + pair);
        const a = parseInt(edge[1], 16), b = parseInt(edge[2], 16);
        const key = pair.slice(0, 2);
        if (!nodes[a] || !nodes[b] || a === b || seen.has(key)) throw new Error("Invalid edge: " + pair);
        seen.add(key);
        edges.push(edge[3] === undefined ? [a, b] : [a, b, Number(edge[3])]);
      }
    } else if (kind === "chain" || kind === "tree") {
      for (let i = 1; i < nodes.length; i++) {
        const parent = kind === "tree" ? Math.floor((i - 1) / 2) : i - 1;
        if (nodes[i].label !== "·" && nodes[parent].label !== "·") edges.push([parent, i]);
      }
    }
    frames.push({ nodes, edges, explanation });
  }
  if (!frames.length) return null;
  if (frames.length < 3) throw new Error("A walkthrough needs at least three steps");
  return {
    layout: layout === "directed" ? "graph" : layout === "row1" ? "row" : layout,
    directed: layout === "directed" || layout === "chain",
    indexBase: layout === "row1" ? 1 : 0,
    frames,
  };
}

export function lessonText(markdown) {
  return markdown.replace(scene, "").replace(/[ \t]+$/gm, "");
}
