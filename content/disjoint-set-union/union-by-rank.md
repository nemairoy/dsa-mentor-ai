# Disjoint Set Union — Union By Rank

## Key idea

Attach the lower-rank root under the higher-rank root. Equal ranks increase the winning rank by one.

## Worked example

1. Root A already has child B and rank one. <!--3d tree *A B C@01-->
2. Root C is a singleton of rank zero. <!--3d tree A B *C@01-->
3. Attach C under A. The larger rank stays one because the tree did not grow taller. <!--3d tree +A +B +C-->

## Cost

O(log n) maximum height without path compression.

## Practice

- Repeat the Union By Rank example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
