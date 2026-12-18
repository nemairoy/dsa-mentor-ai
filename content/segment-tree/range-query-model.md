# Segment Tree — Range Query Model

## Key idea

An inclusive range query combines the requested positions using an associative operation.

## Worked example

1. Query the sum from index 1 through 3. <!--3d row 2 *1 5 3-->
2. The running sum is 1 + 5 = 6. <!--3d row ~2 +1 *5 3-->
3. Add 3 to get 9. Position 0 is excluded. <!--3d row ~2 +1 +5 +3-->

## Cost

O(n) time for a direct scan or O(log n) per segment-tree query.

## Practice

- Repeat the Range Query Model example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
