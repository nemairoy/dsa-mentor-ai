# AVL Tree — Ll Rr Cases

## Key idea

An outer insertion needs a single rotation. Left-left rotates right, and right-right rotates left.

## Worked example

1. Insertion of 1 creates a left-left chain under 3. <!--3d tree *3 2 · 1-->
2. Promote the middle key 2, keeping 1 on its left. <!--3d tree 3 *2 · 1-->
3. Three becomes the right child. The mirror chain 1, 2, 3 requires a left rotation. <!--3d tree +2 +1 +3-->

## Cost

O(1) time to repair a single outer imbalance.

## Practice

- Repeat the Ll Rr Cases example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
