# Binary trees — Lowest Common Ancestor

## Key idea

The lowest common ancestor is the deepest node containing both targets in its subtree, including itself.

## Reasoning

A subtree can report that it contains a target. When the two reports first meet, their parent is the lowest shared ancestor. An ancestor can also be one of the two targets. Check presence separately if either node could be missing.

## Worked example

1. Find the common ancestor of 1 and 6. <!--3d tree 8 3 10 *1 *6-->
2. Both branches of node 3 return a target, making 3 a candidate. <!--3d tree 8 *3 10 +1 +6-->
3. Node 8 is also an ancestor, but both targets came from its left child. Return 3. <!--3d tree ~8 +3 10 +1 +6-->

## Second example

### One target is an ancestor

4. A node can count as its own ancestor. Mark B when the search reaches the left subtree. <!--3d tree A *B C D E-->
5. E lies directly under B, so the subtree at B contains both requested nodes. <!--3d tree A +B C D *E-->
6. A also contains both targets, but B is closer to E. No descendant of B can be an ancestor of B. <!--3d tree ~A +B ~C ~D +E-->

## Cost

O(n) time and O(h) stack space.

## Practice

Draw a tree where the lowest common ancestor of X and Y is X itself.
