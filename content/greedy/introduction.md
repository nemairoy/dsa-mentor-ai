# Greedy — Introduction

## Key idea

Trace the first move and identify the rule behind it.

A greedy rule needs a proof that its local decision preserves an optimal solution.

## Worked example

1. Choose the interval finishing first, [1, 3). <!--3d row *1–3 2–6 3–5-->
2. The long interval overlaps it. The interval starting at 3 remains compatible. <!--3d row +1–3 ~2–6 *3–5-->
3. Two intervals fit. Replacing a later first finish by an earlier one cannot reduce future options. <!--3d row +1–3 ~2–6 +3–5-->

## Cost

O(n log n) time to sort and O(n) time to scan.

## What comes next

- Activity Selection — Select the maximum number of non-overlapping activities by increasing finish time.
- Fractional Knapsack — When items can be divided, taking the highest value per unit weight first maximizes value.
- Interval Scheduling — For unweighted scheduling, sort by finish time and keep the last accepted finish as a boundary.
- Huffman Coding — Huffman coding merges the two least frequent nodes so rare symbols can sit deeper in a prefix tree.
- Proof Strategy — An exchange argument replaces the first decision of an optimal solution with a greedy choice while preserving feasibility.

## Practice

- Repeat the Greedy Choice Property example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
