# Binary search trees — Insertion

## Key idea

Insertion follows a search path until it finds an empty child slot.

## Reasoning

Insertion follows the same comparisons as search until it reaches a vacant child slot. That slot satisfies every bound encountered along the path. Specify the duplicate-key policy before treating an equal comparison as a direction.

## Worked example

1. Insert 6. It is smaller than 8. <!--3d tree *8 3 10 1 ·-->
2. Six exceeds 3. Its right child is empty. <!--3d tree 8 *3 10 1 ·-->
3. Attach 6 there. It lies strictly between 3 and 8. <!--3d tree 8 3 10 1 +6-->

## Second example

### Extend the right branch

4. Seven must lie somewhere in the right subtree. Carry the lower bound of five with you. <!--3d tree *5 2 8-->
5. Seven belongs on the left of 8. That position is empty. <!--3d tree 5 ~2 *8-->
6. Only one child link changes. The new key respects the ordering at both ancestors. <!--3d tree 5 2 8 · · +7-->

## Cost

O(h) time and O(1) iterative space.

## Practice

Insert 9, 5, 11, 7 and 6 into an empty search tree. Draw the final position of 6.
