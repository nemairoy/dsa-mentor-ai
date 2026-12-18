# Backtracking — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

Pruning is safe only when no continuation of a partial choice can meet the goal.

## Worked example

1. Seek a sum of 6 using positive values. The root represents sum zero. <!--3d tree *0 4 7 6 9-->
2. Discard the branch starting at 7. Positive additions can never bring it down to 6. <!--3d tree 0 *4 ~7 6 9-->
3. From 4, adding 2 succeeds. Adding 5 overshoots, so that branch stops. <!--3d tree 0 +4 ~7 +6 ~9-->

## Cost

Worst-case exponential time, with fewer branches explored when bounds are strong.

## Practice

- Repeat the Pruning example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
