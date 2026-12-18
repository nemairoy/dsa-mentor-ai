# Dynamic Programming — Overlapping Subproblems

## Key idea

Overlapping subproblems occur when different branches request the same state.

## Worked example

1. Expand F4 into F3 and F2. <!--3d tree *F4 F3 F2 F2 F1-->
2. F3 requests F2 again as well as F1. <!--3d tree F4 *F3 F2 *F2 F1-->
3. Cache F2 = 1 once. Both branches can reuse that result. <!--3d tree F4 F3 +F2 +F2 F1-->

## Cost

O(n) time and O(n) space with memoization.

## Practice

- Repeat the Overlapping Subproblems example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
