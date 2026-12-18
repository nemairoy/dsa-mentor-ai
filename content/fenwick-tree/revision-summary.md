# Fenwick Tree — Revision Summary

## Key idea

Reconstruct the example from memory. Compare your final answer with the last step.

The least significant set bit gives the interval length of a Fenwick cell.

## Worked example

1. Index 12 is binary 1100. <!--3d row *1 1 0 0-->
2. The rightmost one occupies the fours place. <!--3d row 1 *1 ~0 ~0-->
3. The expression i AND −i isolates 0100, so cell 12 spans four positions. <!--3d row ~0 +1 ~0 ~0-->

## Cost

O(1) for a fixed-width index.

## Review the chapter

- A Fenwick tree stores sums of overlapping suffixes of prefixes. The structure uses one-based indices.
- The least significant set bit gives the interval length of a Fenwick cell.
- Read a one-based Fenwick prefix by repeatedly subtracting the lowest set bit.
- A point increment propagates by repeatedly adding the lowest set bit to the one-based index.
- An inclusive range sum equals the prefix ending at the right boundary minus the prefix before the left boundary.
- Fenwick trees are compact for additive prefixes. Segment trees also support associative queries without inverses.

## Practice

- Repeat the Lsb example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
