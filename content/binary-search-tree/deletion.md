# Binary Search Tree — Deletion

## Key idea

Delete a two-child node by replacing it with its inorder successor and removing the original successor.

## Worked example

1. Remove root 8. Both children must remain reachable. <!--3d tree *8 3 12 1 6 10 14-->
2. Find the smallest value in the right subtree by going left from 12 to 10. <!--3d tree 8 3 *12 1 6 *10 14-->
3. Move 10 to the root and detach its old leaf. The BST order is preserved. <!--3d tree +10 3 12 1 6 · 14-->

## Cost

O(h) time.

## Practice

- Repeat the Deletion example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
