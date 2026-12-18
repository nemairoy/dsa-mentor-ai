# Tree Fundamentals — Traversals

## Key idea

Traversal order depends on when the parent is visited relative to its children.

## Worked example

1. Preorder visits A before B and C, giving A, B, C. <!--3d tree *A B C-->
2. Inorder starts with B, then visits A and C. <!--3d tree A *B C-->
3. Postorder visits both children first, giving B, C, A. <!--3d tree +A +B +C-->

## Cost

O(n) time for a full traversal.

## Practice

- Repeat the Traversals example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
