# Big Omega — Best Case Analysis

## Key idea

Best-case analysis minimizes work over inputs of a fixed size. Omega can bound any chosen cost function.

## Worked example

1. Choose an input where the target 7 is first. <!--3d row *7 3 5-->
2. One comparison succeeds. No suffix inspection is needed. <!--3d row +7 ~3 ~5-->
3. Even a longer input can finish after one comparison. This best-case function has a constant lower bound. <!--3d row +7 ~3 ~5 ~8 ~9-->

## Cost

Θ(1) best-case time for a successful linear search.

## Practice

- Repeat the Best Case Analysis example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
