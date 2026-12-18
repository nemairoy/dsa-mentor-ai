# Graph — Introduction

## Key idea

Trace the first move and identify the rule behind it.

An adjacency list keeps only the neighbors of each vertex. These edges are undirected.

## Worked example

1. From A the edges lead to B and D. <!--3d graph *A B C D@01,03,12-->
2. B lists A and C because edges work in both directions. <!--3d graph A *B C D@01,03,12-->
3. C lists B and D lists A. Three edges occupy six neighbor entries. <!--3d graph +A +B +C +D@01,03,12-->

## Cost

O(V + E) space for adjacency lists.

## What comes next

- BFS — Breadth-first search uses a FIFO queue. Mark vertices when enqueuing to avoid adding the same vertex twice.
- DFS — Depth-first search follows one branch until no unvisited neighbor remains, then returns to the nearest unfinished branch.
- Connected Components — Each traversal from a previously unseen vertex identifies one connected component of an undirected graph.
- Cycle Detection — In a simple undirected graph, a DFS edge to a visited vertex other than the parent reveals a cycle.
- Topological Sort — Topological order places each prerequisite before its dependents. Remove vertices with zero incoming edges.
- Shortest Path Unweighted — BFS discovers shortest paths in an unweighted graph because its queue processes vertices in distance order.

## Practice

- Repeat the Representation example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
