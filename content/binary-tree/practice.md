# Binary Tree — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

The lowest common ancestor is the deepest node containing both targets in its subtree, including itself.

## Worked example

1. Find the common ancestor of 1 and 6. <!--3d tree 8 3 10 *1 *6-->
2. Both branches of node 3 return a target, making 3 a candidate. <!--3d tree 8 *3 10 +1 +6-->
3. Node 8 is also an ancestor, but both targets came from its left child. Return 3. <!--3d tree ~8 +3 10 +1 +6-->

## Cost

O(n) time and O(h) stack space.

## Practice

- Repeat the Lowest Common Ancestor example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
