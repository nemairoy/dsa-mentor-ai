# Time complexity — O(n log n) time

## Key idea

Linear work repeated across logarithmically many levels gives n log n growth.

## Reasoning

A balanced split produces about log₂ n levels. At each level the disjoint subproblems contain n items altogether. If each item needs one operation per level, multiply the level cost by the depth.

## Worked example

1. Splitting four elements in half twice reaches singletons. <!--3d tree *4 2 2 1 1 1 1-->
2. Merge the two pairs. Each of four elements participates once at this level. <!--3d tree 4 *2 *2 1 1 1 1-->
3. Merge the two halves. Four more element visits give 4 × log₂ 4 = 8 overall. <!--3d tree +4 +2 +2 1 1 1 1-->

## Second example

### Double the input

4. Split the input in half repeatedly. Two groups of four still contain eight items in total. <!--3d tree *8 4 4 2 2 2 2-->
5. Each recursive level handles eight items across all its groups. The next level has four pairs. <!--3d tree 8 *4 *4 2 2 2 2-->
6. The four pairs each split into singletons. With one visit per item on each of three split levels, the total is 24. <!--3d tree 8 4 4 +2 +2 +2 +2-->

## Cost

Θ(n log n) time.

## Practice

Calculate total merge visits for 16 values when each merge level visits every item once.
