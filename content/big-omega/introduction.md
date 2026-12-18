# Big Omega — Introduction

## Key idea

Trace the first move and identify the rule behind it.

Big Omega is an eventual lower bound up to a positive constant factor.

## Worked example

1. At n = 1 the lower comparison 2n is 2 and the actual cost is 3. <!--3d bars *1 2 3-->
2. At n = 2 the actual cost is 5, still at least 4. <!--3d bars 2 *4 5-->
3. For every positive n, 2n + 1 ≥ 2n. This proves a linear lower bound. <!--3d bars 3 +6 +7-->

## Cost

Ω(n) lower bound for 2n + 1.

## What comes next

- Lower Bound — A lower bound explains work that every correct algorithm in a model must do.
- Best Case Analysis — Best-case analysis minimizes work over inputs of a fixed size. Omega can bound any chosen cost function.
- Examples — Writing every item imposes a lower bound even when computing each value is trivial.
- Big O Vs Big Omega — An upper bound limits growth from above and a lower bound limits it from below.

## Practice

- Repeat the Definition example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
