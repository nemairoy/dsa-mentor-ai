# Fenwick Tree — Introduction

## Key idea

Trace the first move and identify the rule behind it.

A Fenwick tree stores sums of overlapping suffixes of prefixes. The structure uses one-based indices.

## Worked example

1. Start with [2, 1, 5, 3]. Cell 1 stores only 2. <!--3d row1 *2 1 5 3-->
2. Cell 2 combines positions 1 and 2. Cell 3 stores 5. <!--3d row1 2 *3 5 3-->
3. Cell 4 covers positions 1 through 4 and stores 11. <!--3d row1 2 3 5 +11-->

## Cost

O(n) storage and O(log n) time per prefix query.

## What comes next

- Lsb — The least significant set bit gives the interval length of a Fenwick cell.
- Prefix Sum Query — Read a one-based Fenwick prefix by repeatedly subtracting the lowest set bit.
- Point Update — A point increment propagates by repeatedly adding the lowest set bit to the one-based index.
- Range Sum Query — An inclusive range sum equals the prefix ending at the right boundary minus the prefix before the left boundary.
- Fenwick Vs Segment Tree — Fenwick trees are compact for additive prefixes. Segment trees also support associative queries without inverses.

## Practice

- Repeat the Binary Indexed Tree Model example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
