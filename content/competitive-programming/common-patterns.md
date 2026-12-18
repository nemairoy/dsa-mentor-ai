# Competitive Programming — Common Patterns

## Key idea

Pick a pattern by identifying which work the queries repeat.

## Worked example

1. Two queries ask for sums over [0, 1] and [1, 2]. Both read the middle element. <!--3d row *2 *5 1-->
2. Compute prefix totals once, starting with zero. <!--3d row +0 +2 +7 +8-->
3. The two answers are 7 − 0 and 8 − 2. Each uses two table reads. <!--3d row +7 +6-->

## Cost

O(n) preprocessing and O(1) per static range sum.

## Practice

- Repeat the Common Patterns example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
