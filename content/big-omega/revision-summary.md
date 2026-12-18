# Big Omega — Revision Summary

## Key idea

Reconstruct the example from memory. Compare your final answer with the last step.

A lower bound explains work that every correct algorithm in a model must do.

## Worked example

1. Compare 3 with 7. Only the loser can be ruled out as largest. <!--3d row *3 *7 5 1-->
2. Five loses, eliminating one more candidate. <!--3d row ~3 *7 *5 1-->
3. One also loses. Eliminating n − 1 candidates requires at least n − 1 comparisons. <!--3d row ~3 +7 ~5 ~1-->

## Cost

Ω(n) worst-case comparisons for finding an unsorted maximum.

## Review the chapter

- Big Omega is an eventual lower bound up to a positive constant factor.
- A lower bound explains work that every correct algorithm in a model must do.
- Best-case analysis minimizes work over inputs of a fixed size. Omega can bound any chosen cost function.
- Writing every item imposes a lower bound even when computing each value is trivial.
- An upper bound limits growth from above and a lower bound limits it from below.

## Practice

- Repeat the Lower Bound example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
