# Big Theta — Sandwich Rule

## Key idea

The sandwich rule requires one threshold beyond which both inequalities hold.

## Worked example

1. At n = 1 the proposed upper bound 3n fails for 2n + 2. <!--3d bars *1 4 3-->
2. At n = 2 the cost first fits between n and 3n. <!--3d bars 2 *6 6-->
3. For every n ≥ 2, the extra 2 is at most n. Both bounds now hold together. <!--3d bars +3 +8 +9-->

## Cost

Θ(n) for 2n + 2 beyond n = 2.

## Practice

- Repeat the Sandwich Rule example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
