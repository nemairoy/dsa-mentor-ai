# DP patterns — State Design

## Key idea

A DP state must contain enough information to make the next choice without looking up the full history.

## Reasoning

A useful state summarizes just enough past information to decide every legal next action. Define its meaning in words before choosing a table layout. If two histories with identical state need different future behavior, some information is missing.

## Worked example

1. Define best[i] as the largest non-adjacent sum in the first i positions. <!--3d row *2 7 9-->
2. The first two prefix answers are 2 and 7. <!--3d row +2 *7 9-->
3. Taking 9 combines with the first prefix only. The result is max(7, 2 + 9) = 11. <!--3d row +2 ~7 +9-->

## Second example

### Allow an empty choice

4. Find the largest nonadjacent sum when choosing nothing is allowed. The empty prefix contributes zero. <!--3d row *-4 -1 -3-->
5. Neither of the first two values improves the empty selection. Keep zero as the best prefix sum. <!--3d row ~-4 *-1 -3-->
6. Return zero. A requirement to select at least one item would need a different state or base case. <!--3d row ~-4 ~-1 ~-3-->

## Cost

O(n) time and O(n) space for a prefix table.

## Practice

Define the state for counting paths to a cell when you may remove one obstacle. Which extra fact must be remembered?
