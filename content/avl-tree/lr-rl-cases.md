# AVL Tree — Lr Rl Cases

## Key idea

An inner imbalance needs two rotations. First straighten the child, then rotate the root.

## Worked example

1. Key 2 is in the right subtree of the left child. This is left-right. <!--3d tree *3 1 · · 2-->
2. Rotate left at 1 to produce a left-left chain. <!--3d tree 3 *2 · 1-->
3. Rotate right at 3. A right-left imbalance uses the opposite sequence. <!--3d tree +2 +1 +3-->

## Cost

O(1) time for two rotations.

## Practice

- Repeat the Lr Rl Cases example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
