# Big O — Dominant Term

## Key idea

The fastest growing term bounds the sum when the remaining terms grow no faster.

## Worked example

1. At n = 2 compare the terms 1, 2 and 4. <!--3d bars *1 2 4-->
2. At n = 3 the linear term grows to 3 while the square grows to 9. <!--3d bars 1 *3 9-->
3. For n ≥ 1 all three terms are at most n². Their sum is at most 3n². <!--3d bars 1 3 +9-->

## Cost

O(n²) upper bound for n² + n + 1.

## Practice

- Repeat the Dominant Term example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
