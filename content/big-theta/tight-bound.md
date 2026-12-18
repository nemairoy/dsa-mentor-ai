# Big Theta — Tight Bound

## Key idea

A tight bound grows at the same rate as the measured work.

## Worked example

1. Sum every value. Skipping an unread position could change the answer. <!--3d row *3 2 1-->
2. Each position requires one addition and none is visited twice. <!--3d row +3 *2 1-->
3. Exactly n additions give matching linear upper and lower bounds. <!--3d row +3 +2 +1-->

## Cost

Θ(n) time for a complete scan.

## Practice

- Repeat the Tight Bound example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
