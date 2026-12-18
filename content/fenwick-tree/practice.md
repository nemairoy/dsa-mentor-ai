# Fenwick Tree — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

Fenwick trees are compact for additive prefixes. Segment trees also support associative queries without inverses.

## Worked example

1. Use the same input for both structures. <!--3d row1 *2 *1 *5 *3-->
2. A Fenwick range sum subtracts the first prefix from the total, giving 9. <!--3d row1 ~2 +1 +5 +3-->
3. A segment tree can also merge minima to return 1. Prefix minima cannot generally be subtracted. <!--3d row1 ~2 +1 5 3-->

## Cost

O(n) storage and O(log n) queries for both structures.

## Practice

- Repeat the Fenwick Vs Segment Tree example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
