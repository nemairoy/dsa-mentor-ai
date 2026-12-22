# Graph traversal — Cycle Detection

## Key idea

In a simple undirected graph, a DFS edge to a visited vertex other than the parent reveals a cycle.

## Reasoning

In a simple undirected graph, following the arrival edge backward just returns to the parent. Another visited neighbor can reveal a cycle. Directed graphs need a different check that distinguishes active ancestors from completed work.

## Worked example

1. Begin at A and follow the edge to B. <!--3d graph *A B C D@01,12,20,23-->
2. Ignore the edge back to parent A and continue to C. <!--3d graph +A *B C D@01,12,20,23-->
3. C connects to visited A, which is not its parent B. The cycle is A → B → C → A. <!--3d graph +A +B *C D@01,12,20,23-->

## Second example

### A parent is already seen

4. Look for a cycle on a path of three vertices. Save the incoming edge for each visited node. <!--3d graph *A B C@01,12-->
5. B lists A as a neighbor. This is the same undirected edge we just followed, so continue to C. <!--3d graph +A *B C@01,12-->
6. C also has only its parent as a visited neighbor. No independent edge closes a cycle. <!--3d graph +A +B *C@01,12-->

## Cost

O(V + E) time and O(V) space.

## Practice

Compare a chain A–B–C with the same graph after adding C–A. Which extra edge proves the cycle?
