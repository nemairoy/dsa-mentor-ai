# Time complexity — Linear Time

## Key idea

A full scan performs a bounded amount of work per element.

## Reasoning

A constant amount of work repeated n times gives a linear cost. Consecutive passes add their counts. A second full scan changes the multiplier but still adds only a fixed amount of work per item.

## Worked example

1. Initialize the count of positive entries. One visit counts 1. <!--3d row *1 2 3-->
2. Another visit counts 2. <!--3d row +1 *2 3-->
3. Three entries take three visits. Doubling the entries doubles the visits. <!--3d row +1 +2 +3-->

## Second example

### Two full scans

4. Three visits give the sum. Use it to calculate the average before another scan. <!--3d row *4 *1 *6-->
5. Visit each position a second time to find how many exceed the average. <!--3d row *4 ~1 *6-->
6. Both scans cover the same input once. Doubling the number of visits per item still gives linear growth. <!--3d row +4 ~1 +6-->

## Cost

Θ(n) time and Θ(1) extra space.

## Practice

Count visits for three successive scans over eight values.
