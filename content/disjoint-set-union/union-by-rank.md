# Union–find — Union By Rank

## Key idea

Attach the lower-rank root under the higher-rank root. Equal ranks increase the winning rank by one.

## Reasoning

Rank estimates a root’s potential height. Attaching a lower-rank root below a higher one needs no rank increase. Increase rank on a tie. After path compression, the saved rank can exceed the current height.

## Worked example

1. Root A already has child B and rank one. <!--3d tree *A B C@01-->
2. Root C is a singleton of rank zero. <!--3d tree A B *C@01-->
3. Attach C under A. The larger rank stays one because the tree did not grow taller. <!--3d tree +A +B +C-->

## Second example

### Equal ranks

4. Merge two independent roots of equal rank. Either may become the parent. <!--3d tree *A B C@-->
5. Attach B under A. The equal ranks require increasing the winning root’s rank by one. <!--3d tree +A +B C@01-->
6. C can attach directly to A. This time the winning rank does not increase. <!--3d tree +A B *C@01,02-->

## Cost

O(log n) maximum height without path compression.

## Practice

Merge two rank-one trees, then join a singleton. What rank should the final root hold?
