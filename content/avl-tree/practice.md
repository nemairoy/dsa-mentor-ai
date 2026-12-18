# AVL Tree — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

AVL deletion may reduce a subtree height, so check every ancestor on the return path.

## Worked example

1. Delete leaf 4 from the right of 3. <!--3d tree 3 2 *4 1-->
2. The left subtree is now two levels taller than the empty right subtree. <!--3d tree *3 2 · 1-->
3. Rotate right at 3, update both heights and continue upward if there are more ancestors. <!--3d tree +2 +1 +3-->

## Cost

O(log n) time.

## Practice

- Repeat the Deletion example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
