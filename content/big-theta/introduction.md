# Big Theta — Introduction

## Key idea

Trace the first move and identify the rule behind it.

Big Theta pins a cost between positive constant multiples of the same growth function for all sufficiently large inputs.

## Worked example

1. Compare n, 2n + 1 and 3n at n = 1. <!--3d bars *1 3 3-->
2. At n = 2 the cost is between 2 and 6. <!--3d bars 2 *5 6-->
3. For n ≥ 1 the cost always lies between n and 3n. Both bounds grow linearly. <!--3d bars +3 +7 +9-->

## Cost

Θ(n) for 2n + 1.

## What comes next

- Tight Bound — A tight bound grows at the same rate as the measured work.
- Sandwich Rule — The sandwich rule requires one threshold beyond which both inequalities hold.
- Examples — Visiting a full n-by-n grid gives both a lower and an upper bound of n² cell visits.
- Choosing Notation — Name the cost function first. Use Theta when you can justify both sides for that same function.

## Practice

- Repeat the Definition example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
