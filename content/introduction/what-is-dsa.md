# Problem solving — What is DSA?

## Key idea

A data structure organizes values. An algorithm specifies the steps for turning those values into an answer.

## Reasoning

At every point in a maximum scan, the saved score is the best of the values already read. One comparison extends that guarantee to the next score. After the last read, it covers the entire list.

## Worked example

1. An array stores three scores. The task is to find the highest one. <!--3d row *4 8 2-->
2. Compare the first two scores and remember 8 as the current maximum. <!--3d row 4 *8 2-->
3. Two cannot beat 8. Return 8 after checking each position once. <!--3d row ~4 +8 ~2-->

## Second example

### Negative scores

4. Find the highest score when all scores are negative. Starting at zero would invent a score nobody earned. <!--3d row *-6 -2 -9-->
5. The second score is closer to zero, so it becomes the largest score seen so far. <!--3d row ~-6 *-2 -9-->
6. The last score is smaller. The same list could answer a different question if we changed the comparison rule. <!--3d row ~-6 +-2 ~-9-->

## Cost

O(n) time and O(1) additional space for the scan.

## Practice

Change the goal to finding the smallest score in [−6, −2, −9]. Which comparison changes?
