# Weighted graphs — Minimum Spanning Tree

## Key idea

A minimum spanning tree connects every vertex of a connected undirected graph with minimum total edge weight.

## Reasoning

A spanning tree connects every vertex without cycles while minimizing total edge cost. It can give a longer route between a particular pair than another network. To check a candidate, verify connectivity and the V − 1 edge count before comparing costs.

## Worked example

1. Edges AB, BC, CD and DA cost 1, 4, 2 and 7. Select AB first. <!--3d graph *A *B C D@01:1,12:4,23:2,03:7-->
2. Add CD for 2. Two separate components remain. <!--3d graph +A +B *C *D@01:1,23:2-->
3. Connect them using BC for 4. The three selected edges cost 7 in total. <!--3d graph +A +B +C +D@01:1,12:4,23:2-->

## Second example

### A tie in edge costs

4. All three edges have equal weight. Begin with A–B and compare the ways to connect C. <!--3d graph *A *B C@01:2,12:2,02:2-->
5. Adding B–C connects every vertex. A third edge would introduce a cycle. <!--3d graph +A *B *C@01:2,12:2-->
6. Replace B–C with A–C. Both trees have minimum cost, so a minimum spanning tree need not be unique. <!--3d graph *A +B *C@01:2,02:2-->

## Cost

O(E log E) time for Kruskal’s algorithm.

## Practice

In a triangle with weights 2, 3 and 4, compare the tree’s total cost with the shortest route between the endpoints of the weight-four edge.
