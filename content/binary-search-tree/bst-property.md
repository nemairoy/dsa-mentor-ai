# Binary Search Tree — BST Property

## Key idea

In a strict BST every value in the left subtree is smaller than the root and every value on the right is larger.

## Worked example

1. Use 8 as the dividing value. <!--3d tree *8 3 10 1 6-->
2. All values in the left subtree are below 8, including 6. <!--3d tree 8 *3 10 *1 *6-->
3. Ten exceeds 8 and the subtree rooted at 3 also respects the ordering. <!--3d tree +8 +3 +10 +1 +6-->

## Cost

O(h) time for a search in a tree of height h.

## Practice

- Repeat the BST Property example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
