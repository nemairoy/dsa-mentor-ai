# Graph — Representation

## Key idea

An adjacency list keeps only the neighbors of each vertex. These edges are undirected.

## Worked example

1. From A the edges lead to B and D. <!--3d graph *A B C D@01,03,12-->
2. B lists A and C because edges work in both directions. <!--3d graph A *B C D@01,03,12-->
3. C lists B and D lists A. Three edges occupy six neighbor entries. <!--3d graph +A +B +C +D@01,03,12-->

## Cost

O(V + E) space for adjacency lists.

## Practice

- Repeat the Representation example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
