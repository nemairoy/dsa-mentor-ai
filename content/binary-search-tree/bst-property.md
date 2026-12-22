# Binary search trees — The BST property

## Key idea

In a strict BST every value in the left subtree is smaller than the root and every value on the right is larger.

## Reasoning

In a strict search tree, all keys on the left are smaller than the node and all keys on the right are larger. Each ancestor contributes a bound. A locally valid parent-child comparison can still violate an earlier bound.

## Worked example

1. Use 8 as the dividing value. <!--3d tree *8 3 10 1 6-->
2. All values in the left subtree are below 8, including 6. <!--3d tree 8 *3 10 *1 *6-->
3. Ten exceeds 8 and the subtree rooted at 3 also respects the ordering. <!--3d tree +8 +3 +10 +1 +6-->

## Second example

### A duplicate key

4. Consider inserting another 2 into a strict search tree. Each key may occupy only one node. <!--3d tree *6 2 9-->
5. At the root the new key belongs on the left. That subtree already holds 2. <!--3d tree 6 *2 ~9-->
6. Stop on equality. To support multiple occurrences, store a count with this key or define another duplicate policy. <!--3d tree 6 +2 ~9-->

## Cost

O(h) time for a search in a tree of height h.

## Practice

At root 20, move left to 8 and then right. Give the open interval of allowed keys at that position.
