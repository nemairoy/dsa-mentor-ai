# Competitive Programming — Debugging Strategy

## Key idea

Reduce a failing test to the smallest example and check the first incorrect state.

## Worked example

1. A search for 9 fails. The loop stops before the last index. <!--3d row *3 7 9-->
2. Keep only the final value. Even a single-item input fails. <!--3d row ~3 ~7 *9-->
3. Change the bound to include index n − 1. Recheck the single value, empty input and a missing target. <!--3d row +9-->

## Cost

O(n) time to inspect an n-step trace.

## Practice

- Repeat the Debugging Strategy example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
