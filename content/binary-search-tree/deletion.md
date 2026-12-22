# Binary search trees — Deletion

## Key idea

Delete a two-child node by replacing it with its inorder successor and removing the original successor.

## Reasoning

A leaf can be detached, and a node with one child can be bypassed. For two children, use the smallest key in the right subtree. That successor has no left child, making its original position easier to remove.

## Worked example

1. Remove root 8. Both children must remain reachable. <!--3d tree *8 3 12 1 6 10 14-->
2. Find the smallest value in the right subtree by going left from 12 to 10. <!--3d tree 8 3 *12 1 6 *10 14-->
3. Move 10 to the root and detach its old leaf. The BST order is preserved. <!--3d tree +10 3 12 1 6 · 14-->

## Second example

### Delete a one-child node

4. Find the node to remove and remember the parent link that leads to it. <!--3d tree 8 *4 12 · 6-->
5. Four has no left child. Its right child is the only subtree that needs to be preserved. <!--3d tree 8 *4 12 · *6-->
6. Connect the parent directly to 6. No successor search is necessary when there is only one child. <!--3d tree 8 +6 12-->

## Cost

O(h) time.

## Practice

Delete root 8 from a tree with left child 3 and right child 12 whose left child is 10. Identify the successor.
