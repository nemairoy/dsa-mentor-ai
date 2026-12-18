# Big O — Introduction

## Key idea

Trace the first move and identify the rule behind it.

Big O is an eventual upper bound up to a fixed positive factor.

## Worked example

1. For n = 1 compare the cost 2n + 1 with 3n. Both equal 3. <!--3d bars *1 3 3-->
2. At n = 2 the cost 5 is below 6. <!--3d bars 2 *5 6-->
3. For every n ≥ 1 the extra one is at most n. Thus 2n + 1 ≤ 3n. <!--3d bars 3 +7 +9-->

## Cost

O(n) upper bound for 2n + 1.

## What comes next

- Drop Constants — A constant multiplier changes the amount of work but leaves its growth class unchanged.
- Dominant Term — The fastest growing term bounds the sum when the remaining terms grow no faster.
- Common Classes — Growth classes predict how costs diverge as inputs increase.
- Examples — A search can stop early while still having a linear worst-case upper bound.

## Practice

- Repeat the Definition example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
