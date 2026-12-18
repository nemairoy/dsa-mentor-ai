# Binary Search Tree — Insertion

## Key idea

Insertion follows a search path until it finds an empty child slot.

## Worked example

1. Insert 6. It is smaller than 8. <!--3d tree *8 3 10 1 ·-->
2. Six exceeds 3. Its right child is empty. <!--3d tree 8 *3 10 1 ·-->
3. Attach 6 there. It lies strictly between 3 and 8. <!--3d tree 8 3 10 1 +6-->

## Cost

O(h) time and O(1) iterative space.

## Practice

- Repeat the Insertion example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
