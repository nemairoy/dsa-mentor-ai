# Backtracking — Pruning

## Key idea

Pruning is safe only when no continuation of a partial choice can meet the goal.

## Reasoning

A branch can be discarded as soon as a bound proves that no completion can meet the goal. That proof depends on the allowed future moves. Overshooting a target is reversible if negative additions are permitted.

## Worked example

1. Seek a sum of 6 using positive values. The root represents sum zero. <!--3d tree *0 4 7 6 9-->
2. Discard the branch starting at 7. Positive additions can never bring it down to 6. <!--3d tree 0 *4 ~7 6 9-->
3. From 4, adding 2 succeeds. Adding 5 overshoots, so that branch stops. <!--3d tree 0 +4 ~7 +6 ~9-->

## Second example

### Prune an undershoot

4. A partial solution must reach 8. Check how much each branch could add before exploring every child. <!--3d tree *0 2 4 5 6-->
5. From 2, at most four more units are available. Even its best completion falls short, so skip both leaves. <!--3d tree 0 ~2 4 ~5 ~6-->
6. The other branch can still reach the target. Pruning is safe only when the bound rules out every completion. <!--3d tree 0 ~2 *4 ~5 ~6-->

## Cost

Worst-case exponential time, with fewer branches explored when bounds are strong.

## Practice

For target 7, compare pruning a partial sum of 9 when remaining choices are [1, 2] and when they are [−2, 1].
