# Tree fundamentals — What makes a tree binary?

## Key idea

A binary tree distinguishes left and right child positions and allows either to be empty.

## Reasoning

Each position has a left slot and a right slot. Either can be empty independently. Two trees with a single child can therefore differ in shape depending on which slot is occupied.

## Worked example

1. Root 8 has two children. <!--3d tree *8 3 10 1 ·-->
2. Node 3 has a left child and an empty right slot. <!--3d tree 8 *3 10 1 ·-->
3. Both 1 and 10 are leaves. A binary tree need not be full. <!--3d tree 8 3 +10 +1 ·-->

## Second example

### A missing left child

4. A binary tree may have an empty left position and an occupied right position. <!--3d tree *4 · 9-->
5. An empty left link ends only that branch. Traversal must still inspect the right child. <!--3d tree 4 · *9-->
6. Count the root, zero nodes on the left and one node on the right. Vacant positions add nothing. <!--3d tree +4 · +9-->

## Cost

O(n) time to inspect n nodes.

## Practice

Draw the two distinct binary trees with root A and one child B.
