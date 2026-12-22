# Space complexity — Space Time Tradeoff

## Key idea

A lookup table saves repeated search work by spending memory once.

## Reasoning

Separate one-time setup from the price of each query. A table pays off when enough queries reuse the stored information. If input changes often, include the price of updating that information as well.

## Worked example

1. Finding 1 by scanning requires four comparisons here. <!--3d row *6 2 9 1-->
2. Insert each value into a set, using up to four stored keys. <!--3d row +6 +2 +9 +1-->
3. Further membership queries can use the set. Building it may be unnecessary for one query. <!--3d row 6 2 9 *1-->

## Second example

### Repeated queries

4. Suppose many queries ask for interval totals. A full scan adds the same values again each time. <!--3d row *2 *5 *7 *9-->
5. Spend a single pass building totals, including a zero for the empty prefix. <!--3d row +0 +2 +7 +14 +23-->
6. The sum of 5 and 7 now takes two reads. With only one short query, building this table could cost more than a scan. <!--3d row 0 *2 7 *14 23-->

## Cost

O(n) extra space for O(1) expected membership checks.

## Practice

For 100 membership queries, compare repeated scans with building one set.
