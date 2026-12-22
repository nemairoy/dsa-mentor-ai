# Graph traversal — Representation

## Key idea

An adjacency list keeps only the neighbors of each vertex. These edges are undirected.

## Reasoning

An adjacency list records neighbors per vertex. A directed edge contributes one outgoing entry, while an ordinary undirected edge contributes one at each endpoint. Include vertices with empty lists so isolated nodes remain visible.

## Worked example

1. From A the edges lead to B and D. <!--3d graph *A B C D@01,03,12-->
2. B lists A and C because edges work in both directions. <!--3d graph A *B C D@01,03,12-->
3. C lists B and D lists A. Three edges occupy six neighbor entries. <!--3d graph +A +B +C +D@01,03,12-->

## Second example

### An isolated vertex

4. Build adjacency lists for a graph with four vertices and only two undirected edges. <!--3d graph *A B C D@01,12-->
5. B touches both edges. Listing each endpoint ensures a walk can follow the edge in either direction. <!--3d graph A *B C D@01,12-->
6. D has no incident edge. Allocate an empty list anyway so the representation still includes all vertices. <!--3d graph +A +B +C *D@01,12-->

## Cost

O(V + E) space for adjacency lists.

## Practice

Write adjacency lists for A–B and B–C with isolated D. Count all neighbor entries.
