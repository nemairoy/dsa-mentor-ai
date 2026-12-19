export function sortSteps(id, a, record) {
  let comparisons = 0, moves = 0;
  const insertion = id === "sorting.insertion-sort";
  const counts = () => `checks = ${comparisons}  ·  ${insertion ? "shifts" : "swaps"} = ${moves}`;
  function exchange(i, j) {
    [a[i], a[j]] = [a[j], a[i]];
    moves++;
  }
  const n = a.length;
  let conclusion = n === 1 ? "A single value is already sorted." : "Every value is now in ascending order.";
  record(a, () => "idle", "Sort in ascending order", "The height of each bar represents its value. Track how comparisons change the order.", counts());
  if (id === "sorting.bubble-sort") {
    for (let end = n - 1; end > 0; end--) {
      const before = moves;
      for (let i = 0; i < end; i++) {
        const swap = a[i] > a[i + 1];
        const pair = (j) => j > end ? "done" : j === i || j === i + 1 ? "focus" : "idle";
        comparisons++;
        record(a, pair, `Pass ${n - end} · Compare`, swap
          ? `${a[i]} exceeds ${a[i + 1]}. These neighbors must exchange places.`
          : `${a[i]} ≤ ${a[i + 1]}. Leave the pair in place. Equal values keep their original order.`, counts());
        if (swap) {
          exchange(i, i + 1);
          record(a, pair, "Swap neighbors", `${a[i + 1]} moves right to index ${i + 1}. It is the largest value seen on this pass so far.`, counts());
        }
      }
      if (before === moves) {
        conclusion = "No swaps on this pass means every remaining pair is ordered. Stop early.";
        break;
      }
      if (end > 1) record(a, (i) => i >= end ? "done" : "idle", "Shorten the next pass",
        `${a[end]} is fixed at index ${end}. The next pass can skip the confirmed suffix.`, counts());
    }
  } else if (id === "sorting.selection-sort") {
    for (let i = 0; i < n - 1; i++) {
      let min = i;
      for (let j = i + 1; j < n; j++) {
        comparisons++;
        const smaller = a[j] < a[min];
        record(a, (k) => k < i ? "done" : k === j || k === min ? "focus" : "idle",
          smaller ? "Update the candidate" : "Keep the candidate", smaller
            ? `${a[j]} is smaller than ${a[min]}. Remember index ${j} until the scan finishes.`
            : `${a[j]} is at least ${a[min]}. Index ${min} still holds the smallest value seen in this scan.`, counts());
        if (smaller) min = j;
      }
      if (min !== i) exchange(i, min);
      record(a, (k) => k <= i ? "done" : "idle", "Extend the sorted prefix", min === i
        ? `The smallest remaining value is already at index ${i}. Skip the swap.`
        : `Swap indices ${i} and ${min}. This fixes ${a[i]} at index ${i}.`, counts());
    }
  } else {
    for (let i = 1; i < n; i++) {
      let j = i;
      const key = a[i];
      while (j > 0) {
        comparisons++;
        const shift = a[j - 1] > key;
        record(a, (k) => k === j || k === j - 1 ? "focus" : k <= i ? "done" : "idle",
          `Insert ${key}`, shift ? `Shift ${a[j - 1]} right because it exceeds the saved key ${key}. The key moves one place left.`
            : `${a[j - 1]} ≤ ${key}. Everything earlier is also small enough. Stop shifting.`, counts());
        if (!shift) break;
        // Draw the saved key in the gap so that each frame keeps every bar.
        exchange(j, j - 1);
        j--;
      }
      record(a, (k) => k <= i ? "done" : "idle", "Place the key",
        `Write ${key} at index ${j}. The first ${i + 1} positions are sorted relative to each other.`, counts());
    }
  }
  record(a, () => "done", "Sorted", conclusion, counts());
}
