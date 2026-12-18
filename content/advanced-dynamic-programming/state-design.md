# Advanced Dynamic Programming — State Design

## Key idea

A DP state must contain enough information to make the next choice without looking up the full history.

## Worked example

1. Define best[i] as the largest non-adjacent sum in the first i positions. <!--3d row *2 7 9-->
2. The first two prefix answers are 2 and 7. <!--3d row +2 *7 9-->
3. Taking 9 combines with the first prefix only. The result is max(7, 2 + 9) = 11. <!--3d row +2 ~7 +9-->

## Cost

O(n) time and O(n) space for a prefix table.

## Practice

- Repeat the State Design example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
