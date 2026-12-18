# Tree Fundamentals — Introduction

## Key idea

Trace the first move and identify the rule behind it.

A tree links a root to subtrees. Each non-root node has exactly one parent.

## Worked example

1. A is the root because it has no parent. <!--3d tree *A B C D E-->
2. B is a child of A and parent of D and E. <!--3d tree A *B C D E-->
3. C, D and E have no children. These are the leaves. <!--3d tree A B +C +D +E-->

## Cost

O(n) time to visit all n nodes.

## What comes next

- Node Depth Height — Depth counts edges from the root. Height counts edges on the longest downward path.
- Traversals — Traversal order depends on when the parent is visited relative to its children.
- Level Order — A FIFO queue visits all nodes of one depth before the next.
- Binary Tree — A binary tree distinguishes left and right child positions and allows either to be empty.
- Tree Recursion — A recursive tree algorithm combines answers returned by smaller subtrees.

## Practice

- Repeat the Terminology example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
