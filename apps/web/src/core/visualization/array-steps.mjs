const outside = (i, l, r) => i < l || i > r ? "muted" : "focus";
const done = () => "done";
const idle = () => "idle";

export function arraySteps(id, a, target, end, record) {
  const n = a.length;
  if (id === "arrays.indexing") {
    record(a, idle, "Check the index", "An index counts positions from zero. The last legal index is one less than the length.", "length = " + n);
    record(a, (i) => i === target ? "focus" : "idle", "Locate the slot",
      "The index is inside the valid range. Jump directly to this position without scanning earlier items.", "0 ≤ " + target + " < " + n);
    record(a, (i) => i === target ? "done" : "muted", "Read the value",
      "Index " + target + " holds " + a[target] + ". Reading any valid slot costs one direct access.", "return " + a[target]);
  } else if (id === "arrays.traversal") {
    let sum = 0;
    for (const [i, v] of a.entries()) {
      record(a, (j) => j < i ? "done" : j === i ? "focus" : "idle", `Read index ${i}`,
        `Add ${v} to the running total. It now covers every value from index 0 through ${i}.`,
        `${sum} + (${v}) = ${sum + v}`);
      sum += v;
    }
    record(a, done, "Return the total", "Every position contributed exactly once. The accumulator holds the entire sum.", `sum = ${sum}`);
  } else if (id === "arrays.prefix-sum") {
    const prefix = [0, ...a];
    record(prefix, (i) => i ? "idle" : "focus", "Reserve a zero",
      "Prefix 0 represents an empty range. Each slot to its right starts with the next input value.", "P[0] = 0");
    for (let i = 1; i <= n; i++) {
      prefix[i] += prefix[i - 1];
      record(prefix, (j) => j < i ? "done" : j === i ? "focus" : "idle", `Build prefix ${i}`,
        `Include the value at input index ${i - 1}. Slot ${i} now stores the sum of the first ${i} ${i === 1 ? "value" : "values"}.`,
        `${prefix[i - 1]} + (${a[i - 1]}) = ${prefix[i]}`);
    }
    record(prefix, (i) => i === target || i === end + 1 ? "done" : "muted", "Cancel the shared prefix",
      `To sum input indices ${target} through ${end}, subtract everything before ${target} from the first ${end + 1} values.`,
      `P[${end + 1}] − P[${target}] = ${prefix[end + 1] - prefix[target]}`);
  } else if (id === "arrays.sliding-window") {
    const k = target;
    let sum = a.slice(0, k).reduce((x, y) => x + y);
    let best = sum, start = 0;
    record(a, (i) => i < k ? "focus" : "idle", "Fill the first window",
      `Start with the sum of ${k === 1 ? "the first value" : "the first " + k + " values"}. Using this sum as the best also works for negative inputs.`,
      `sum = best = ${sum}`);
    for (let r = k; r < n; r++) {
      const old = sum;
      sum += a[r] - a[r - k];
      const improved = sum > best;
      if (improved) { best = sum; start = r - k + 1; }
      record(a, (i) => i > r ? "idle" : outside(i, r - k + 1, r), "Shift one position",
        `Drop ${a[r - k]} and include ${a[r]}. ${improved ? "This beats the previous best." : "Keep the earlier best of " + best + "."}`,
        `${old} − (${a[r - k]}) + (${a[r]}) = ${sum}`);
    }
    record(a, (i) => i >= start && i < start + k ? "done" : "muted", "Keep the best sum",
      `All windows of size ${k} have been checked. The first maximum starts at index ${start}.`, `best = ${best}`);
  } else if (id === "arrays.two-pointer") {
    let l = 0, r = n - 1;
    record(a, idle, "Choose two positions", `Find two distinct indices whose values add up to ${target}. Start at opposite ends of the sorted input.`, `target = ${target}`);
    while (l < r) {
      const sum = a[l] + a[r];
      const matches = sum === target;
      const reason = sum < target
        ? `Even the largest remaining partner falls short of ${target}. Move the left pointer right.`
        : `Even the smallest remaining partner overshoots ${target}. Move the right pointer left.`;
      record(a, (i) => i === l || i === r ? (matches ? "done" : "focus") : i < l || i > r ? "muted" : "idle",
        matches ? "Pair found" : "Compare the endpoints",
        matches ? `Indices ${l} and ${r} give the target sum. Return both values.` : reason,
        `${a[l]} + (${a[r]}) = ${sum}`);
      if (matches) return;
      if (sum < target) l++;
      else r--;
    }
    record(a, () => "muted", "No pair", "Only one position remains. Using it twice would break the distinct-index rule.", "return None");
  } else if (id === "searching.linear-search") {
    for (const [i, v] of a.entries()) {
      record(a, (j) => j < i ? "muted" : j === i ? "focus" : "idle", `Inspect index ${i}`,
        v === target ? "This value equals the target. All earlier positions have been ruled out." :
          i + 1 === n ? "This is the last position and its value differs from the target." : "This position fails the equality test. Check its neighbor next.",
        `${v} ${v === target ? "=" : "≠"} ${target}`);
      if (v === target) {
        record(a, (j) => j === i ? "done" : j < i ? "muted" : "idle", "First match", "Later occurrences cannot improve this index, so stop scanning.", `return ${i}`);
        return;
      }
    }
    record(a, () => "muted", "No match", "Every position failed the equality test. Return the missing-value sentinel.", "return −1");
  } else {
    binarySteps(id, a, target, record);
  }
}

function binarySteps(id, a, target, record) {
  const exact = id === "searching.binary-search";
  const upper = id === "searching.upper-bound";
  let l = 0, r = exact ? a.length - 1 : a.length;
  const interval = () => `[${l}, ${r}${exact ? "]" : ")"}`;
  const rule = upper ? ">" : "≥";
  record(a, idle, exact ? "Find a match" : "Find the boundary",
    exact ? `Look for ${target}. Both ends of the interval are candidates. Any matching index is valid.` :
      `Find the first value ${rule} ${target}. The right boundary starts one past the last index.`, `range = ${interval()}`);
  while (exact ? l <= r : l < r) {
    const mid = Math.floor((l + r) / 2);
    const v = a[mid];
    record(a, (i) => i === mid ? "focus" : i < l || i > r ? "muted" : "idle", "Test the midpoint",
      `Halve the gap in ${interval()}, rounding down. Index ${mid} holds ${v}. Compare it with ${target}.`,
      `mid = ${l} + (${r} − ${l}) // 2 = ${mid}`);
    if (exact && v === target) {
      record(a, (i) => i === mid ? "done" : i < l || i > r ? "muted" : "idle",
        "Match found", `The midpoint contains ${target}. Return its zero-based index.`, `return ${mid}`);
      return;
    }
    const advance = v < target || (upper && v === target);
    if (advance) l = mid + 1;
    else r = exact ? mid - 1 : mid;
    const reason = advance
      ? `${v} ${v === target ? "equals" : "is less than"} ${target}. ${upper ? "We need a strictly larger value." : "Everything to the left is too small as well."} Skip through index ${mid}.`
      : exact ? `${v} exceeds ${target}. All later values are at least as large. Drop index ${mid} and everything after it.`
        : `${v} ${rule} ${target}. Keep index ${mid} as a possible answer while checking for an earlier one.`;
    record(a, (i) => outside(i, l, r), advance ? "Raise the lower limit" : "Lower the upper limit", reason, `left = ${l}  ·  right = ${r}`);
  }
  if (exact) {
    record(a, () => "muted", "Target absent", "Left crossed right. The inclusive interval is empty, so no matching index exists.", "return −1");
  } else {
    record(a, (i) => i === l ? "done" : "muted", "Boundaries meet",
      l === a.length ? `No value satisfies the test. Index ${l} is the insertion point after the last value.` :
        `At index ${l}, ${a[l]} is the first value ${rule} ${target}. Every earlier index fails the test.`, `return ${l}`);
  }
}
