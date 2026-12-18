# Fenwick Tree — Range Sum Query

## Key idea

An inclusive range sum equals the prefix ending at the right boundary minus the prefix before the left boundary.

## Worked example

1. For one-based positions 2 through 4, the full prefix sum is 11. <!--3d row1 2 1 5 *3-->
2. The prefix before position 2 contains only 2. <!--3d row1 *2 1 5 3-->
3. Subtract to get 11 − 2 = 9. <!--3d row1 ~2 +1 +5 +3-->

## Cost

O(log n) time.

## Practice

- Repeat the Range Sum Query example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
