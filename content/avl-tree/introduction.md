# AVL Tree — Introduction

## Key idea

Trace the first move and identify the rule behind it.

The AVL balance factor equals left height minus right height. Its absolute value must be at most one.

## Worked example

1. Use height −1 for an empty subtree. The leaf 10 has height zero. <!--3d tree 8 *3 *10 1 ·-->
2. Node 3 has height one because of its left child. <!--3d tree 8 *3 10 +1 ·-->
3. The root factor is 1 − 0 = 1, so the tree is balanced. <!--3d tree +8 +3 +10 1 ·-->

## Cost

O(1) time per balance check with cached heights.

## What comes next

- Rotations — A rotation changes the root of a subtree without changing its inorder sequence.
- Ll Rr Cases — An outer insertion needs a single rotation. Left-left rotates right, and right-right rotates left.
- Lr Rl Cases — An inner imbalance needs two rotations. First straighten the child, then rotate the root.
- Insertion — Insert as in a BST, update heights on the return path and repair the first unbalanced ancestor.
- Deletion — AVL deletion may reduce a subtree height, so check every ancestor on the return path.

## Practice

- Repeat the Balance Factor example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
