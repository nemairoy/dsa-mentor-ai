# Arrays — Revision Summary

## Key idea

Reconstruct the example from memory. Compare your final answer with the last step.

A zero-based index counts the number of slots before a value.

## Worked example

1. Index 0 holds 8, the first value. <!--3d row *8 3 6 2-->
2. Offset 2 lands on 6, the third value. <!--3d row 8 3 *6 2-->
3. The last legal index is length minus one, here 3. Index 4 would be outside the array. <!--3d row 8 3 6 +2-->

## Python example

```python
items = [8, 3, 6, 2]
print(items[2], items[-1])  # 6 2
```

## Cost

O(1) access.

## Review the chapter

- A fixed-width array stores consecutive elements at equal byte intervals.
- A zero-based index counts the number of slots before a value.
- Traversal visits every position once. Keep a running sum to avoid rereading the prefix.
- Insert by moving the suffix right, starting at the far end to protect unread values.
- Deleting an array element leaves a gap that the following elements must fill.
- An unsorted array offers no safe way to skip an unchecked position.
- In a sorted array, the two end values tell us which pointer can safely move.
- Prefix sums turn a range sum into the difference between two cumulative totals.
- A fixed-size window keeps its sum by subtracting the outgoing value and adding the incoming one.

## Practice

- Repeat the Indexing example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
