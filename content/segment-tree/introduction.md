# Segment Tree — Introduction

## Key idea

Trace the first move and identify the rule behind it.

An inclusive range query combines the requested positions using an associative operation.

## Worked example

1. Query the sum from index 1 through 3. <!--3d row 2 *1 5 3-->
2. The running sum is 1 + 5 = 6. <!--3d row ~2 +1 *5 3-->
3. Add 3 to get 9. Position 0 is excluded. <!--3d row ~2 +1 +5 +3-->

## Cost

O(n) time for a direct scan or O(log n) per segment-tree query.

## What comes next

- Build — A sum segment tree stores input values in leaves and range sums in parents.
- Range Query — Use a stored aggregate for a fully covered interval. Descend only through partial overlaps.
- Point Update — Changing one value affects only its leaf and ancestors.
- Lazy Propagation — Lazy propagation updates a covered aggregate immediately and defers work on descendants until needed.
- Min Max Sum Queries — The same interval decomposition works for sum, minimum and maximum if the merge operation and neutral element agree.

## Practice

- Repeat the Range Query Model example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
