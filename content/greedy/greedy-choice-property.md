# Greedy algorithms — Greedy Choice Property

## Key idea

A greedy rule needs a proof that its local decision preserves an optimal solution.

## Reasoning

A greedy choice is safe when committing to it leaves at least one optimal completion. For interval count, swapping in the earliest finish cannot take time away from later compatible activities.

## Worked example

1. Choose the interval finishing first, [1, 3). <!--3d row *1–3 2–6 3–5-->
2. The long interval overlaps it. The interval starting at 3 remains compatible. <!--3d row +1–3 ~2–6 *3–5-->
3. Two intervals fit. Replacing a later first finish by an earlier one cannot reduce future options. <!--3d row +1–3 ~2–6 +3–5-->

## Second example

### Earliest start fails

4. Starting first looks attractive, but the long interval overlaps all three alternatives. <!--3d row *0–8 1–3 3–5 5–7-->
5. Finishing at 3 leaves room for both later activities. They meet exactly at their boundaries. <!--3d row ~0–8 *1–3 3–5 5–7-->
6. The same time budget accommodates three short activities. Finishing early preserves capacity for later choices. <!--3d row ~0–8 +1–3 +3–5 +5–7-->

## Cost

O(n log n) time to sort and O(n) time to scan.

## Practice

Construct three intervals where taking the longest first prevents selecting two shorter activities.
