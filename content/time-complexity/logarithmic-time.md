# Time complexity — Logarithmic Time

## Key idea

Repeatedly dividing a positive size by two creates a logarithmic number of levels.

## Reasoning

Count how often a quantity can shrink by a fixed factor before it reaches one. Doubling the starting size adds only one more halving. This is why a search that safely discards half its candidates scales well.

## Worked example

1. Start with eight candidates. <!--3d bars *8 4 2 1-->
2. One decision halves eight to four. <!--3d bars ~8 *4 2 1-->
3. Another halves four to two. <!--3d bars ~8 ~4 *2 1-->
4. Three halvings reach one, because 2³ = 8. <!--3d bars ~8 ~4 ~2 +1-->

## Second example

### An odd size

5. A failed binary-search comparison discards the midpoint and one side. At most four of nine values remain. <!--3d bars *9 4 2 1-->
6. An even interval can leave unequal sides. Continue with the larger possible side to estimate the worst case. <!--3d bars 9 *4 2 1-->
7. One final probe checks the singleton. An unsuccessful search uses at most four probes here. <!--3d bars 9 4 *2 +1-->

## Cost

Θ(log n) time for repeated halving.

## Practice

Compare the number of halvings needed to reduce 16 and 32 candidates to one.
