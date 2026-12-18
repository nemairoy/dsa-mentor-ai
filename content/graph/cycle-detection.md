# Graph — Cycle Detection

## Key idea

In a simple undirected graph, a DFS edge to a visited vertex other than the parent reveals a cycle.

## Worked example

1. Begin at A and follow the edge to B. <!--3d graph *A B C D@01,12,20,23-->
2. Ignore the edge back to parent A and continue to C. <!--3d graph +A *B C D@01,12,20,23-->
3. C connects to visited A, which is not its parent B. The cycle is A → B → C → A. <!--3d graph +A +B *C D@01,12,20,23-->

## Cost

O(V + E) time and O(V) space.

## Practice

- Repeat the Cycle Detection example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
