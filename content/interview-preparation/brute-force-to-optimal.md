# Interview Preparation — Brute Force To Optimal

## Key idea

Improve a brute-force pair search by storing information from earlier elements.

## Worked example

1. To find a sum of 9, a nested loop would try each possible pair. <!--3d row *2 7 11 15-->
2. Store 2. On reaching 7, look up the complement 9 − 7. <!--3d row +2 *7 11 15-->
3. The earlier 2 completes the pair. A set avoids rescanning the prefix. <!--3d row +2 +7 ~11 ~15-->

## Cost

O(n) expected time and O(n) space with a hash set.

## Practice

- Repeat the Brute Force To Optimal example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
