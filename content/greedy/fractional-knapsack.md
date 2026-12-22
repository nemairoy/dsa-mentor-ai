# Greedy algorithms — Fractional Knapsack

## Key idea

When items can be divided, taking the highest value per unit weight first maximizes value.

## Reasoning

Compare value per unit weight. If an allocation keeps lower-density material while higher-density material is still available, exchanging equal weights improves the value. Divisibility makes this exchange possible.

## Worked example

1. Items weigh 10, 20 and 30. Their value densities are 6, 5 and 4. Capacity is 50. <!--3d bars *6 5 4-->
2. Take all of the first two items for value 60 + 100. Twenty units of capacity remain. <!--3d bars +6 *5 4-->
3. Take 20 of the last 30 units for another 80. Total value is 240. <!--3d bars +6 +5 +4-->

## Second example

### Partial last item

4. A weighs 2 kg and B weighs 4 kg. With a 4 kg budget, prioritize the taller density bar. <!--3d bars *5 3-->
5. A uses half the capacity. Only 2 kg remain for B, whose full weight is 4 kg. <!--3d bars +5 *3-->
6. The fractional rule permits buying only 2 kg of B. A whole-item constraint would invalidate this step. <!--3d bars +5 +3-->

## Cost

O(n log n) time.

## Practice

With capacity 3, compare taking from items worth 8 for 2 kg and 9 for 3 kg. Compute the best fractional value.
