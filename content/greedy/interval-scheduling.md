# Greedy — Interval Scheduling

## Key idea

For unweighted scheduling, sort by finish time and keep the last accepted finish as a boundary.

## Worked example

1. Accept [0, 3). <!--3d row *0–3 2–4 3–7-->
2. Reject [2, 4) because its start precedes 3. <!--3d row +0–3 ~2–4 3–7-->
3. Accept [3, 7). Touching endpoints do not overlap for half-open intervals. <!--3d row +0–3 ~2–4 +3–7-->

## Cost

O(n log n) time.

## Practice

- Repeat the Interval Scheduling example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
