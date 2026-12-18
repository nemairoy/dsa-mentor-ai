# Graph — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

BFS discovers shortest paths in an unweighted graph because its queue processes vertices in distance order.

## Worked example

1. Set distance to A to zero. Seek D. <!--3d graph *A B C D E@01,04,12,23,43-->
2. Discover B and E at distance one and save A as parent. <!--3d graph +A *B C D *E@01,04,12,23,43-->
3. B discovers C and E discovers D at distance two. <!--3d graph +A +B *C *D +E@01,04,12,23,43-->
4. Follow parents backward from D through E to A. The shortest route A → E → D has two edges. <!--3d graph +A ~B ~C +D +E@01,04,12,23,43-->

## Cost

O(V + E) time and O(V) extra space.

## Practice

- Repeat the Shortest Path Unweighted example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
