# Segment Tree — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

The same interval decomposition works for sum, minimum and maximum if the merge operation and neutral element agree.

## Worked example

1. Query the last three elements. <!--3d row ~2 *1 *5 *3-->
2. Minimum selects 1. A missing range contributes positive infinity. <!--3d row ~2 +1 5 3-->
3. Maximum selects 5. A missing range contributes negative infinity. <!--3d row ~2 1 +5 3-->
4. Sum adds all three values to get 9. Its neutral element is zero. <!--3d row ~2 +1 +5 +3-->

## Cost

O(log n) per range query after O(n) construction.

## Practice

- Repeat the Min Max Sum Queries example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
