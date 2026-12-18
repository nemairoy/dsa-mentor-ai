# Tree Fundamentals — Terminology

## Key idea

A tree links a root to subtrees. Each non-root node has exactly one parent.

## Worked example

1. A is the root because it has no parent. <!--3d tree *A B C D E-->
2. B is a child of A and parent of D and E. <!--3d tree A *B C D E-->
3. C, D and E have no children. These are the leaves. <!--3d tree A B +C +D +E-->

## Cost

O(n) time to visit all n nodes.

## Practice

- Repeat the Terminology example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
