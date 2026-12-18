# Space Complexity — Recursion Stack

## Key idea

Count simultaneous unfinished calls to measure recursion memory.

## Worked example

1. Enter a recursive countdown at 3. <!--3d stack *3-->
2. Call 2 before the first call returns. <!--3d stack 3 *2-->
3. At depth three all previous frames still exist. <!--3d stack 3 2 *1-->
4. After 1 and 2 return their memory is released. Peak depth was three. <!--3d stack +3-->

## Cost

O(n) stack space for linear recursion.

## Practice

- Repeat the Recursion Stack example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
