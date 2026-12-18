# Binary Tree — Height Diameter

## Key idea

Height follows one downward path. Diameter is the longest path between any pair of nodes, measured here in edges.

## Worked example

1. Each leaf has height zero. <!--3d tree 8 3 *10 *1 *6-->
2. Node 3 has height one. The path from 1 to 6 spans two edges. <!--3d tree 8 *3 10 +1 +6-->
3. The root has height two. The path 1 → 3 → 8 → 10 spans three edges, the diameter. <!--3d tree +8 +3 +10 +1 6-->

## Cost

O(n) time and O(h) stack space.

## Practice

- Repeat the Height Diameter example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
