import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";
import { exampleForm, simulate } from "../apps/web/src/core/visualization/experiments.mjs";

const content = async (name) => JSON.parse(await readFile(new URL("../content/" + name + ".json", import.meta.url), "utf8"));
const { topics } = await content("lesson-briefs");

test("each original topic has a unique question, three choices and a worked answer", async () => {
  const checks = await content("lesson-checks");
  const prompts = new Set();
  assert.deepEqual(Object.keys(checks).sort(), Object.keys(topics).sort());
  for (const [id, { question, choices, correct, explanation }] of Object.entries(checks)) {
    assert.ok(question.endsWith("?") && !prompts.has(question), id);
    prompts.add(question);
    assert.equal(choices.length, 3, id);
    assert.equal(new Set(choices.map((s) => s.trim())).size, 3, id);
    assert.ok(Number.isInteger(correct) && choices[correct]?.trim() && explanation.length >= 32, id);
  }
  const binary = checks["searching.binary-search"];
  assert.equal(binary.choices[binary.correct], "[3, 4]");
});

function run(id, ...fields) {
  const result = simulate(id, fields.map(String));
  assert.ok(!result.error, id + " " + result.error);
  const { trace, titles, readouts } = result;
  assert.ok(trace.frames.length >= 2 && trace.frames.length <= 50, id);
  assert.equal(titles.length, trace.frames.length);
  assert.equal(readouts.length, trace.frames.length);
  for (const [i, frame] of trace.frames.entries()) {
    assert.ok(titles[i] && readouts[i] && frame.explanation && frame.nodes.length, id);
    for (const node of frame.nodes) {
      assert.ok(["focus", "done", "idle", "muted"].includes(node.state));
      assert.doesNotMatch(node.label, /NaN|undefined/);
    }
  }
  return { ...result, last: readouts.at(-1), final: trace.frames.at(-1).nodes };
}

test("all supported custom examples produce bounded playable slides", () => {
  const examples = Object.keys(topics).filter(exampleForm);
  assert.equal(examples.length, 19);
  for (const id of examples) run(id, ...exampleForm(id).values);
});

test("invalid edits give a message without emitting a partial walkthrough", () => {
  for (const [id, ...fields] of [
    ["searching.binary-search", "3,1", "2"], ["searching.linear-search", "2,,3", "2"], ["arrays.indexing", "1,2", "2"],
    ["arrays.traversal", "1,2,3,4,5,6,7,8"], ["arrays.two-pointer", "1,2", ""],
    ["arrays.sliding-window", "1,2", "3"], ["arrays.sliding-window", "1,2", "0"],
    ["arrays.prefix-sum", "1,2", "1", "0"], ["arrays.prefix-sum", "1,2", "0", "2"],
    ["sorting.insertion-sort", "-1,2"], ["sorting.selection-sort", "2.5"], ["sorting.bubble-sort", ""],
    ["strings.palindrome", "ab ca"], ["graph.dfs", "AB,BA", "B"], ["graph.bfs", "AC", "B"],
    ["graph.bfs", "AA", "A"], ["graph.dfs", "AB, BC, CD, DE, EF, AF, BE, CF", "A"],
  ]) {
    const result = simulate(id, fields);
    assert.ok(result.error && !result.trace, id);
  }
});

test("custom searches distinguish absent values, duplicate boundaries and insertion at n", () => {
  for (const values of [[0], [-4, -4, -2, 0, 1, 1, 2], [3, 3, 3]]) {
    for (let target = -5; target <= 4; target++) {
      for (const [name, predicate] of [["lower-bound", (v) => v >= target], ["upper-bound", (v) => v > target]]) {
        const i = values.findIndex(predicate);
        assert.equal(run("searching." + name, values, target).last, "return " + (i < 0 ? values.length : i));
      }
      const found = run("searching.binary-search", values, target);
      if (values.includes(target)) assert.equal(values[Number(found.last.slice(7))], target);
      else assert.equal(found.last, "return −1");
      const first = values.indexOf(target);
      assert.equal(run("searching.linear-search", values, target).last, "return " + (first < 0 ? "−1" : first));
    }
  }
});

test("custom sorting preserves multiplicities at every step and stops on sorted input", () => {
  const numeric = (a, b) => a - b;
  for (const sort of ["selection", "insertion", "bubble"]) {
    for (const values of [[9], [7, 6, 5, 4, 3, 2, 1], [0, 1, 0, 5, 5, 4], [0, 0, 0]]) {
      const result = run("sorting." + sort + "-sort", values);
      const expected = [...values].sort(numeric);
      for (const step of result.trace.frames) {
        assert.deepEqual(step.nodes.map((n) => Number(n.label)).sort(numeric), expected);
      }
      assert.deepEqual(result.final.map((n) => Number(n.label)), expected);
    }
  }
  assert.equal(run("sorting.bubble-sort", [1, 2, 3, 4]).last, "checks = 3  ·  swaps = 0");
});

test("array examples handle negative sums, singleton intervals and distinct indices", () => {
  assert.equal(run("arrays.indexing", [8, 3, 4], 1).last, "return 3");
  assert.equal(run("arrays.traversal", [-2, 4, 0]).last, "sum = 2");
  assert.equal(run("arrays.sliding-window", [-4, -2, -1], 2).last, "best = -3");
  assert.equal(run("arrays.prefix-sum", [4, -1, 2], 1, 1).last, "P[2] − P[1] = -1");
  assert.equal(run("arrays.two-pointer", [4], 8).last, "return None");
  assert.equal(run("arrays.two-pointer", [4, 4], 8).last, "4 + (4) = 8");
});

test("string windows never retreat past a removed duplicate", () => {
  assert.equal(run("strings.sliding-window", "abba").last, "return 2");
  assert.equal(run("strings.palindrome", "a").last, "return True");
  assert.equal(run("strings.palindrome", "abb").last, "return False");
  assert.equal(run("strings.two-pointer", "hello").last, "olleh");
  assert.equal(run("strings.traversal", "queue").last, "total = 4");
  assert.equal(run("strings.frequency-counting", "aaab").last, "a=3  b=1");
});

test("BFS and DFS avoid revisits on cycles and exclude unreachable components", () => {
  for (const name of ["bfs", "dfs"]) {
    const result = run("graph." + name, "AB, AC, BD, CD, EF", "a");
    assert.equal(result.last, name === "bfs" ? "A → B → C → D" : "A → B → D → C");
    assert.deepEqual(result.final.map((n) => n.state), ["done", "done", "done", "done", "muted", "muted"]);
  }
});
