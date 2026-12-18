# Segment Tree — Range Query

## Key idea

Use a stored aggregate for a fully covered interval. Descend only through partial overlaps.

## Worked example

1. Query indices 1 through 3. The root covers too much. <!--3d tree *11 3 8 2 1 5 3-->
2. The right half lies entirely inside the range. Take its sum 8. <!--3d tree 11 *3 +8 2 1 5 3-->
3. From the left half take only index 1. The answer is 1 + 8 = 9. <!--3d tree 11 3 +8 ~2 +1 5 3-->

## Cost

O(log n) time per range query.

## Practice

- Repeat the Range Query example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
