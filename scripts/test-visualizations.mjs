import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import { parseTrace, lessonText } from "../apps/web/src/core/visualization/trace.mjs";

const example = async (name) => parseTrace((await readFile(new URL("../content/" + name + ".md", import.meta.url), "utf8")).split("## Second example")[0]);
const trace = (scene) => [1, 2, 3].map((i) => i + ". Inspect the state. <!--3d " + scene + "-->").join("\r\n");
const labels = (frame) => frame.nodes.map((node) => node.label);

test("steps stay readable in Markdown and retrieval text", () => {
  const source = trace("row *1 +3 ~5 7");
  const { frames } = parseTrace(source);
  assert.equal(frames.length, 3);
  assert.deepEqual(frames[0].nodes.map((n) => n.state), ["focus", "done", "muted", "idle"]);
  assert.equal(lessonText(source), "1. Inspect the state.\r\n2. Inspect the state.\r\n3. Inspect the state.");
  assert.equal(parseTrace("An unannotated article."), null);
});

test("reject invalid scenes before indexing", () => {
  for (const input of [
    trace("chart 1"), trace("row *"), trace("graph A B@02"), trace("graph A B@01,01"),
    trace("graph A B@01@10"), trace("directed A B@00"), trace("row " + "2 ".repeat(17)),
    trace("row A").replace("1.", "4."), trace("row A").replace("row", "tree"),
    "1. Incomplete. <!--3d row 1-->",
  ]) assert.throws(() => parseTrace(input), undefined, input);
});

test("chains use arrows and trees skip vacant child slots", () => {
  const chain = parseTrace(trace("chain A B C"));
  assert.equal(chain.directed, true);
  assert.deepEqual(chain.frames[0].edges, [[0, 1], [1, 2]]);
  assert.deepEqual(parseTrace(trace("tree A · C D E F")).frames[0].edges, [[0, 2], [2, 5]]);
});

test("binary search narrows the interval and returns the right index", async () => {
  const { frames } = await example("searching/binary-search");
  assert.deepEqual(frames[2].nodes.map((n) => n.state), ["muted", "muted", "muted", "focus", "focus"]);
  assert.deepEqual(frames.at(-1).nodes[3], { label: "8", state: "done" });
  assert.equal(parseTrace(trace("row1 4 5 6")).indexBase, 1);
});

test("sorting frames preserve all values and finish in order", async () => {
  for (const name of ["bubble-sort", "insertion-sort", "selection-sort", "merge-sort", "quick-sort"]) {
    const { frames } = await example("sorting/" + name);
    const sorted = labels(frames[0]).sort((a, b) => a - b);
    for (const frame of frames) assert.deepEqual(labels(frame).sort((a, b) => a - b), sorted, name);
    assert.deepEqual(labels(frames.at(-1)), sorted, name);
  }
});

test("graph visits, edge directions and weights match the captions", async () => {
  const bfs = await example("graph/bfs");
  const dfs = await example("graph/dfs");
  assert.deepEqual(bfs.frames[0].edges, dfs.frames[0].edges);
  assert.match(bfs.frames.at(-1).explanation, /A, B, E, C, D/);
  assert.match(dfs.frames.at(-1).explanation, /A, B, C, E, D/);
  const dijkstra = await example("advanced-graph-algorithms/dijkstra");
  assert.equal(dijkstra.directed, true);
  assert.deepEqual(dijkstra.frames.at(-1).edges, [[0, 1, 1], [1, 2, 2], [2, 3, 1]]);
  const bellman = await example("advanced-graph-algorithms/bellman-ford");
  assert.deepEqual(bellman.frames[0].edges.at(-1), [1, 2, -2]);
});

test("the final four queens share no row, column or diagonal", async () => {
  const { frames } = await example("backtracking/n-queens");
  const queens = labels(frames.at(-1)).flatMap((value, i) => value === "Q" ? [[Math.floor(i / 4), i % 4]] : []);
  assert.equal(queens.length, 4);
  for (const project of [(r) => r, (_, c) => c, (r, c) => r + c, (r, c) => r - c]) {
    assert.equal(new Set(queens.map(([r, c]) => project(r, c))).size, 4);
  }
});

test("the presentation keeps the chosen concept, captions and calculations together", async () => {
  const { topics } = JSON.parse(await readFile(new URL("../content/lesson-briefs.json", import.meta.url), "utf8"));
  const binary = topics["searching.binary-search"];
  assert.match(binary.bn, /মাঝের/);
  assert.match(binary.hi, /बीच/);
  assert.equal(binary.titles[2], "Discard the left half");
  assert.match(binary.readouts[2], /left = 3/);
  assert.equal(topics["graph.bfs"].readouts[2], "queue [E, C]");
  const lesson = await readFile(new URL("../content/searching/binary-search.md", import.meta.url), "utf8");
  const all = parseTrace(lesson).frames;
  assert.equal(binary.variation.start, (await example("searching/binary-search")).frames.length);
  assert.equal(all.length, binary.titles.length);
  assert.ok(all.length > binary.variation.start);
  assert.match(binary.readouts.at(-1), /return −1/);
});

const variation = async (name) => {
  const { topics } = JSON.parse(await readFile(new URL("../content/lesson-briefs.json", import.meta.url), "utf8"));
  const info = topics[name.replace("/", ".")].variation;
  const text = await readFile(new URL("../content/" + name + ".md", import.meta.url), "utf8");
  return parseTrace(text).frames.slice(info.start);
};

test("second sorting examples use their own input and preserve the multiset", async () => {
  for (const name of ["bubble-sort", "selection-sort", "insertion-sort", "merge-sort", "quick-sort"]) {
    const frames = await variation("sorting/" + name);
    const sorted = labels(frames[0]).sort((a, b) => a - b);
    for (const frame of frames) assert.deepEqual(labels(frame).sort((a, b) => a - b), sorted, name);
    assert.deepEqual(labels(frames.at(-1)), sorted);
  }
});

test("alternate graph examples retain both directed costs and the shorter detour", async () => {
  const cycle = await variation("advanced-graph-algorithms/bellman-ford");
  for (const frame of cycle) assert.deepEqual(frame.edges, [[0, 1, 2], [1, 2, -3], [2, 1, 1]]);
  const shortest = await variation("advanced-graph-algorithms/dijkstra");
  const path = shortest.at(-1).edges;
  assert.deepEqual(path, [[0, 2, 2], [2, 1, 1], [1, 3, 2]]);
  assert.equal(path.reduce((sum, [, , cost]) => sum + cost, 0), 5);
});

test("every course part has an independent written guide, example and exercise in each lesson", async () => {
  const roadmap = JSON.parse(await readFile(new URL("../content/roadmap.json", import.meta.url), "utf8"));
  const prompts = new Set();
  const guides = new Set();
  for (const { slug, lessons } of roadmap.chapters) {
    for (const lesson of lessons) {
      const path = "../content/" + slug + "/" + lesson.slug + ".md";
      const source = await readFile(new URL(path, import.meta.url), "utf8");
      const guide = source.split("## Reasoning")[1].split("## Worked example")[0].trim();
      const prompt = source.split("## Practice")[1].trim();
      assert.ok(guide.length > 90 && !guides.has(guide), path);
      assert.ok(prompt.length > 30 && !prompts.has(prompt), path);
      guides.add(guide);
      prompts.add(prompt);
    }
  }
});
