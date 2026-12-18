# Space Complexity — In Place Algorithms

## Key idea

An in-place reversal reuses the input buffer and a constant number of temporary variables.

## Worked example

1. Save an endpoint and swap the outer pair. <!--3d row *1 2 3 *4-->
2. The boundaries move inward without creating another array. <!--3d row +4 *2 *3 +1-->
3. Swap the middle pair to finish. The input itself holds the answer. <!--3d row +4 +3 +2 +1-->

## Cost

O(n) time and O(1) auxiliary space.

## Practice

- Repeat the In Place Algorithms example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
