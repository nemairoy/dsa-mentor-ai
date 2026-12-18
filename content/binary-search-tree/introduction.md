# Binary Search Tree — Introduction

## Key idea

Trace the first move and identify the rule behind it.

In a strict BST every value in the left subtree is smaller than the root and every value on the right is larger.

## Worked example

1. Use 8 as the dividing value. <!--3d tree *8 3 10 1 6-->
2. All values in the left subtree are below 8, including 6. <!--3d tree 8 *3 10 *1 *6-->
3. Ten exceeds 8 and the subtree rooted at 3 also respects the ordering. <!--3d tree +8 +3 +10 +1 +6-->

## Cost

O(h) time for a search in a tree of height h.

## What comes next

- Search — Each comparison selects the only BST subtree that could contain the target.
- Insertion — Insertion follows a search path until it finds an empty child slot.
- Deletion — Delete a two-child node by replacing it with its inorder successor and removing the original successor.
- Inorder Sorted Order — Inorder yields ascending values because the entire left subtree precedes each root.
- Floor Ceil — Floor is the largest key at most the target. Ceiling is the smallest key at least the target.
- Validation — Validation propagates an allowed interval from all ancestors. A local parent check alone can miss violations.

## Practice

- Repeat the BST Property example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
