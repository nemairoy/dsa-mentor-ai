# Greedy — Greedy Choice Property

## Key idea

A greedy rule needs a proof that its local decision preserves an optimal solution.

## Worked example

1. Choose the interval finishing first, [1, 3). <!--3d row *1–3 2–6 3–5-->
2. The long interval overlaps it. The interval starting at 3 remains compatible. <!--3d row +1–3 ~2–6 *3–5-->
3. Two intervals fit. Replacing a later first finish by an earlier one cannot reduce future options. <!--3d row +1–3 ~2–6 +3–5-->

## Cost

O(n log n) time to sort and O(n) time to scan.

## Practice

- Repeat the Greedy Choice Property example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
