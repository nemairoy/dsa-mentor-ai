# Space Complexity — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

A lookup table saves repeated search work by spending memory once.

## Worked example

1. Finding 1 by scanning requires four comparisons here. <!--3d row *6 2 9 1-->
2. Insert each value into a set, using up to four stored keys. <!--3d row +6 +2 +9 +1-->
3. Further membership queries can use the set. Building it may be unnecessary for one query. <!--3d row 6 2 9 *1-->

## Cost

O(n) extra space for O(1) expected membership checks.

## Practice

- Repeat the Space Time Tradeoff example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
