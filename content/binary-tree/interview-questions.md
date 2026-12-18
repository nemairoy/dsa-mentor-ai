# Binary Tree — Interview Questions

## Key idea

Explain your choice aloud. What condition makes each move safe, and when would it fail?

Height follows one downward path. Diameter is the longest path between any pair of nodes, measured here in edges.

## Worked example

1. Each leaf has height zero. <!--3d tree 8 3 *10 *1 *6-->
2. Node 3 has height one. The path from 1 to 6 spans two edges. <!--3d tree 8 *3 10 +1 +6-->
3. The root has height two. The path 1 → 3 → 8 → 10 spans three edges, the diameter. <!--3d tree +8 +3 +10 +1 6-->

## Cost

O(n) time and O(h) stack space.

## Interview prompts

- What would you check before applying Height Diameter?
- What changes if the input doubles?
- Which assumption would you test first?

## Practice

- Repeat the Height Diameter example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
