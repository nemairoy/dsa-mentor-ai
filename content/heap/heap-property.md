# Heap — Heap Property

## Key idea

A min-heap is a complete tree where each parent is no greater than either child.

## Worked example

1. Two is at the root and is no larger than 5 or 3. <!--3d tree *2 5 3 9 7-->
2. Five is no larger than either of its children. <!--3d tree 2 *5 3 *9 *7-->
3. The minimum is 2. Siblings 5 and 3 need no left-to-right ordering. <!--3d tree +2 +5 +3 +9 +7-->

## Cost

O(1) time to inspect the minimum.

## Practice

- Repeat the Heap Property example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
