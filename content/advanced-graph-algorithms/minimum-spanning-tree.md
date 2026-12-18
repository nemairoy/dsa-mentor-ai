# Advanced Graph Algorithms — Minimum Spanning Tree

## Key idea

A minimum spanning tree connects every vertex of a connected undirected graph with minimum total edge weight.

## Worked example

1. Edges AB, BC, CD and DA cost 1, 4, 2 and 7. Select AB first. <!--3d graph *A *B C D@01:1,12:4,23:2,03:7-->
2. Add CD for 2. Two separate components remain. <!--3d graph +A +B *C *D@01:1,23:2-->
3. Connect them using BC for 4. The three selected edges cost 7 in total. <!--3d graph +A +B +C +D@01:1,12:4,23:2-->

## Cost

O(E log E) time for Kruskal’s algorithm.

## Practice

- Repeat the Minimum Spanning Tree example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
