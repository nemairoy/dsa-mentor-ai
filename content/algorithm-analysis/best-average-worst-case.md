# Algorithm analysis — Best, average and worst case

## Key idea

Best, average and worst cases compare inputs of the same size under a chosen cost model.

## Reasoning

Fix the input size first. Then compare how different arrangements affect a single algorithm. A mean also requires a distribution of inputs, so averaging only the fastest and slowest cases can mislead.

## Worked example

1. Finding 3 takes one comparison, the best successful case. <!--3d row *3 6 9-->
2. Finding 6 takes two. Uniformly choosing among the three targets gives an average of two comparisons. <!--3d row 3 *6 9-->
3. Finding 9 or missing the target takes all three comparisons. <!--3d row ~3 ~6 +9-->

## Second example

### A missing key

4. Use a left-to-right equality scan. The first comparison fails. <!--3d row *3 6 9-->
5. The algorithm has no sorted-input guarantee. Seeing 6 gives it no rule for skipping later positions. <!--3d row ~3 *6 9-->
6. A missing key costs a full scan, just like a match in the last slot. The return values differ even when the work is equal. <!--3d row ~3 ~6 ~9-->

## Cost

O(1) best case and O(n) worst case for linear search.

## Practice

Compute the mean number of checks when a target is equally likely to appear in any of four positions.
