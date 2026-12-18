# Disjoint Set Union — Cycle Detection

## Key idea

An undirected edge creates a cycle when its endpoints already share a representative.

## Worked example

1. Join A and B because their representatives differ. <!--3d graph *A *B C@-->
2. Join B and C. Now all three share one root. <!--3d graph A *B *C@01-->
3. The proposed C–A edge joins vertices already connected by a path. It closes a cycle. <!--3d graph +A +B +C@01,12,20-->

## Cost

O(E α(V)) amortized time after initialization.

## Practice

- Repeat the Cycle Detection example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
