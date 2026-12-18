# Big O — Revision Summary

## Key idea

Reconstruct the example from memory. Compare your final answer with the last step.

A constant multiplier changes the amount of work but leaves its growth class unchanged.

## Worked example

1. At input size 2 a single pass costs 2 visits. <!--3d bars *2 4 6-->
2. Two passes need 4 visits. <!--3d bars 2 *4 6-->
3. Three need 6. At any size the cost stays exactly 3n, bounded by a constant times n. <!--3d bars 2 4 +6-->

## Cost

O(n) time for any fixed number of full passes.

## Review the chapter

- Big O is an eventual upper bound up to a fixed positive factor.
- A constant multiplier changes the amount of work but leaves its growth class unchanged.
- The fastest growing term bounds the sum when the remaining terms grow no faster.
- Growth classes predict how costs diverge as inputs increase.
- A search can stop early while still having a linear worst-case upper bound.

## Practice

- Repeat the Drop Constants example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
