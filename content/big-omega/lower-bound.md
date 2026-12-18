# Big Omega — Lower Bound

## Key idea

A lower bound explains work that every correct algorithm in a model must do.

## Worked example

1. Compare 3 with 7. Only the loser can be ruled out as largest. <!--3d row *3 *7 5 1-->
2. Five loses, eliminating one more candidate. <!--3d row ~3 *7 *5 1-->
3. One also loses. Eliminating n − 1 candidates requires at least n − 1 comparisons. <!--3d row ~3 +7 ~5 ~1-->

## Cost

Ω(n) worst-case comparisons for finding an unsorted maximum.

## Practice

- Repeat the Lower Bound example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
