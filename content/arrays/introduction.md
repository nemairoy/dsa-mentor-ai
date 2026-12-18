# Arrays — Introduction

## Key idea

Trace the first move and identify the rule behind it.

A fixed-width array stores consecutive elements at equal byte intervals.

## Worked example

1. Start at byte address 100. Each integer occupies four bytes. <!--3d row *100 104 108 112-->
2. Moving forward one slot adds four to the address. <!--3d row 100 *104 108 112-->
3. Index 2 starts at 100 + 2 × 4 = 108. No earlier value needs to be read. <!--3d row 100 104 +108 112-->

## Python example

```python
base, width, index = 100, 4, 2
print(base + index * width)  # 108
```

## Cost

O(1) address calculation.

## What comes next

- Indexing — A zero-based index counts the number of slots before a value.
- Traversal — Traversal visits every position once. Keep a running sum to avoid rereading the prefix.
- Insertion — Insert by moving the suffix right, starting at the far end to protect unread values.
- Deletion — Deleting an array element leaves a gap that the following elements must fill.
- Search — An unsorted array offers no safe way to skip an unchecked position.
- Two Pointer — In a sorted array, the two end values tell us which pointer can safely move.
- Prefix Sum — Prefix sums turn a range sum into the difference between two cumulative totals.
- Sliding Window — A fixed-size window keeps its sum by subtracting the outgoing value and adding the incoming one.

## Practice

- Repeat the Memory Layout example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
