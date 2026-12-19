export function stringSteps(id, a, record) {
  const done = () => "done";
  if (id === "strings.two-pointer" || id === "strings.palindrome") {
    const reverse = id === "strings.two-pointer";
    record(a, () => "idle", reverse ? "Reverse the word" : "Check for symmetry",
      reverse ? "Exchange the outside letters first. Move inward until the pointers meet or cross."
        : "A palindrome reads the same from either end. A single mismatched pair rules it out.", `length = ${a.length}`);
    for (let l = 0, r = a.length - 1; l < r; l++, r--) {
      const pair = (i) => i === l || i === r ? "focus" : i < l || i > r ? "done" : "idle";
      const mismatch = a[l] !== a[r];
      record(a, pair, reverse ? "Exchange the endpoints" : "Compare mirrored letters",
        reverse ? `Move “${a[l]}” to index ${r} and “${a[r]}” to index ${l}.` :
          mismatch ? `“${a[l]}” and “${a[r]}” differ. The inside letters cannot fix this mismatch.`
            : `Both positions contain “${a[l]}”. Continue inward.`, `left = ${l}  ·  right = ${r}`);
      if (reverse) [a[l], a[r]] = [a[r], a[l]];
      else if (mismatch) {
        record(a, (i) => i === l || i === r ? "focus" : "muted", "Mismatch found",
          `Stop at indices ${l} and ${r}. This word is not a palindrome.`, "return False");
        return;
      }
    }
    record(a, done, reverse ? "Reversal complete" : "Palindrome",
      `No pairs remain. ${a.length % 2 ? "The center letter pairs with itself." : "The pointers have crossed."}`,
      reverse ? a.join("") : "return True");
  } else if (id === "strings.sliding-window") {
    const seen = new Map();
    let left = 0, start = 0, best = 0;
    for (const [right, ch] of a.entries()) {
      const prev = seen.get(ch) ?? -1;
      const repeat = prev >= left;
      if (repeat) left = prev + 1;
      seen.set(ch, right);
      const size = right - left + 1;
      if (size > best) { best = size; start = left; }
      record(a, (i) => i < left ? "muted" : i <= right ? "focus" : "idle",
        repeat ? "Skip the duplicate" : "Extend the window",
        repeat ? `“${ch}” last appeared at index ${prev}. Move the start to ${left} to restore uniqueness.` :
          prev >= 0 ? `The earlier “${ch}” is outside the window. Keep the left boundary at ${left}.` :
            `“${ch}” is new. Include it without moving the left boundary.`, `length = ${size}  ·  best = ${best}`);
    }
    record(a, (i) => i >= start && i < start + best ? "done" : "muted", "Longest distinct substring",
      `“${a.slice(start, start + best).join("")}” is the first window to reach the maximum length without repeating a letter.`, `return ${best}`);
  } else {
    const vowels = id === "strings.traversal";
    const counts = new Map();
    const tally = () => [...counts].map(([c, n]) => c + "=" + n).join("  ");
    const vowel = (ch) => "aeiou".includes(ch);
    let total = 0;
    for (const [i, ch] of a.entries()) {
      const old = counts.get(ch) ?? 0;
      counts.set(ch, old + 1);
      if (vowel(ch)) total++;
      record(a, (j) => j === i ? "focus" : j > i ? "idle" : vowels && !vowel(a[j]) ? "muted" : "done",
        `Read “${ch}”`, vowels ? vowel(ch) ? "This is a vowel. Increase the count by one." : "Skip the consonant. Keep the running count."
          : `Update only the counter for “${ch}”. It goes from ${old} to ${old + 1}.`, vowels ? `vowels = ${total}` : tally());
    }
    record(a, (i) => vowels && !vowel(a[i]) ? "muted" : "done", vowels ? "Vowel count" : "Frequency table",
      vowels ? "Every vowel contributes once, including repeated vowels." : "The counters add up to the length of the word. Each occurrence contributes once.",
      vowels ? `total = ${total}` : tally());
  }
}
