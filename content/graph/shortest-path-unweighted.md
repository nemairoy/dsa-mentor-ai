# Graph traversal — Unweighted shortest paths

## Key idea

BFS discovers shortest paths in an unweighted graph because its queue processes vertices in distance order.

## Reasoning

BFS expands distance layers in order. A newly discovered neighbor is one edge farther than the current vertex. Record that parent once to reconstruct a shortest route, even when several equal-length routes exist.

## Worked example

1. Set distance to A to zero. Seek D. <!--3d graph *A B C D E@01,04,12,23,43-->
2. Discover B and E at distance one and save A as parent. <!--3d graph +A *B C D *E@01,04,12,23,43-->
3. B discovers C and E discovers D at distance two. <!--3d graph +A +B *C *D +E@01,04,12,23,43-->
4. Follow parents backward from D through E to A. The shortest route A → E → D has two edges. <!--3d graph +A ~B ~C +D +E@01,04,12,23,43-->

## Second example

### Compare two routes

5. Travel from A to D. Every edge has unit cost, so the shortest route uses the fewest edges. <!--3d graph *A B C D E@01,12,23,04,43-->
6. Both neighbors enter the queue. Process the entire layer before expanding deeper paths. <!--3d graph +A *B C D *E@01,12,23,04,43-->
7. E discovers D after two edges. Reaching D via C would require a third edge. <!--3d graph +A +B *C *D +E@01,12,23,04,43-->
8. Read parent links backward from D. Reversing that list gives a shortest path. <!--3d graph +A ~B ~C +D +E@01,12,23,04,43-->

## Cost

O(V + E) time and O(V) extra space.

## Practice

Construct two different shortest paths from A to D using four vertices. Which parent is recorded if B is visited first?
