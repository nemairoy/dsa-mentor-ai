# Big O — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

A search can stop early while still having a linear worst-case upper bound.

## Worked example

1. Search for a missing 5. Compare the first value. <!--3d row *6 2 8-->
2. No ordering guarantee allows the last check to be skipped. <!--3d row ~6 *2 8-->
3. Three comparisons settle this input. A list of length n always needs at most n checks. <!--3d row ~6 ~2 +8-->

## Cost

O(n) time and O(1) extra space.

## Practice

- Repeat the Examples example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
