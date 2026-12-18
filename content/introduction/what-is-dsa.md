# Introduction — What Is Dsa

## Key idea

A data structure organizes values. An algorithm specifies the steps for turning those values into an answer.

## Worked example

1. An array stores three scores. The task is to find the highest one. <!--3d row *4 8 2-->
2. Compare the first two scores and remember 8 as the current maximum. <!--3d row 4 *8 2-->
3. Two cannot beat 8. Return 8 after checking each position once. <!--3d row ~4 +8 ~2-->

## Cost

O(n) time and O(1) additional space for the scan.

## Practice

- Repeat the What Is Dsa example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
