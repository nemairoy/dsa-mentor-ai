# Greedy — Fractional Knapsack

## Key idea

When items can be divided, taking the highest value per unit weight first maximizes value.

## Worked example

1. Items weigh 10, 20 and 30. Their value densities are 6, 5 and 4. Capacity is 50. <!--3d bars *6 5 4-->
2. Take all of the first two items for value 60 + 100. Twenty units of capacity remain. <!--3d bars +6 *5 4-->
3. Take 20 of the last 30 units for another 80. Total value is 240. <!--3d bars +6 +5 +4-->

## Cost

O(n log n) time.

## Practice

- Repeat the Fractional Knapsack example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
