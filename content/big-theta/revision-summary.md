# Big Theta — Revision Summary

## Key idea

Reconstruct the example from memory. Compare your final answer with the last step.

A tight bound grows at the same rate as the measured work.

## Worked example

1. Sum every value. Skipping an unread position could change the answer. <!--3d row *3 2 1-->
2. Each position requires one addition and none is visited twice. <!--3d row +3 *2 1-->
3. Exactly n additions give matching linear upper and lower bounds. <!--3d row +3 +2 +1-->

## Cost

Θ(n) time for a complete scan.

## Review the chapter

- Big Theta pins a cost between positive constant multiples of the same growth function for all sufficiently large inputs.
- A tight bound grows at the same rate as the measured work.
- The sandwich rule requires one threshold beyond which both inequalities hold.
- Visiting a full n-by-n grid gives both a lower and an upper bound of n² cell visits.
- Name the cost function first. Use Theta when you can justify both sides for that same function.

## Practice

- Repeat the Tight Bound example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
