# Fenwick Tree — Lsb

## Key idea

The least significant set bit gives the interval length of a Fenwick cell.

## Worked example

1. Index 12 is binary 1100. <!--3d row *1 1 0 0-->
2. The rightmost one occupies the fours place. <!--3d row 1 *1 ~0 ~0-->
3. The expression i AND −i isolates 0100, so cell 12 spans four positions. <!--3d row ~0 +1 ~0 ~0-->

## Cost

O(1) for a fixed-width index.

## Practice

- Repeat the Lsb example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
