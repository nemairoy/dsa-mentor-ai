# Algorithm Analysis — Best Average Worst Case

## Key idea

Best, average and worst cases compare inputs of the same size under a chosen cost model.

## Worked example

1. Finding 3 takes one comparison, the best successful case. <!--3d row *3 6 9-->
2. Finding 6 takes two. Uniformly choosing among the three targets gives an average of two comparisons. <!--3d row 3 *6 9-->
3. Finding 9 or missing the target takes all three comparisons. <!--3d row ~3 ~6 +9-->

## Cost

O(1) best case and O(n) worst case for linear search.

## Practice

- Repeat the Best Average Worst Case example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
