# Advanced Graph Algorithms — Floyd Warshall

## Key idea

Floyd–Warshall tries every vertex as an intermediate point between every pair of endpoints.

## Worked example

1. The direct A–C distance is 9. A–B costs 2 and B–C costs 3. <!--3d graph *A B *C@01:2,02:9,12:3-->
2. Allow B as an intermediate vertex. The candidate cost is 2 + 3 = 5. <!--3d graph A *B C@01:2,02:9,12:3-->
3. Replace distance[A][C] by the smaller value 5. Repeat this comparison for every pair. <!--3d graph +A +B +C@01:2,12:3-->

## Cost

O(V³) time and O(V²) space.

## Practice

- Repeat the Floyd Warshall example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
