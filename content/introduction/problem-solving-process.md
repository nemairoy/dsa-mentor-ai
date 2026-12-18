# Introduction — Problem Solving Process

## Key idea

Turn a problem statement into a precise input, output and rule before writing code.

## Worked example

1. Find the first even number in this list. Return its index, or −1 if absent. <!--3d row *3 1 4-->
2. Test the values from left to right. Both 3 and 1 are odd. <!--3d row ~3 *1 4-->
3. Four is even. Its index is 2. Test an all-odd list next to check the missing case. <!--3d row ~3 ~1 +4-->

## Cost

O(n) time and O(1) extra space here.

## Practice

- Repeat the Problem Solving Process example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
