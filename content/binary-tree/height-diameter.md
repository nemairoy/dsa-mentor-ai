# Binary trees — Height and diameter

## Key idea

Height follows one downward path. Diameter is the longest path between any pair of nodes, measured here in edges.

## Reasoning

A subtree contributes its longest downward arm to its parent. At the current node, joining its left and right arms gives the longest path through that node. Retain the best path seen anywhere because the diameter can lie below the root.

## Worked example

1. Each leaf has height zero. <!--3d tree 8 3 *10 *1 *6-->
2. Node 3 has height one. The path from 1 to 6 spans two edges. <!--3d tree 8 *3 10 +1 +6-->
3. The root has height two. The path 1 → 3 → 8 → 10 spans three edges, the diameter. <!--3d tree +8 +3 +10 +1 6-->

## Second example

### A one-sided tree

4. Count edges. The leaf alone has height zero and a longest path of zero edges. <!--3d tree A B · *C-->
5. B has a single branch reaching C. Its longest path ends at B or C. <!--3d tree A *B · +C-->
6. The diameter can end at the root. In this chain both height and diameter are two edges. <!--3d tree +A +B · +C-->

## Cost

O(n) time and O(h) stack space.

## Practice

Give a root two branches of lengths three and one. Calculate the root height and the longest path through it.
