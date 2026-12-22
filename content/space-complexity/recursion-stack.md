# Space complexity — Recursion Stack

## Key idea

Count simultaneous unfinished calls to measure recursion memory.

## Reasoning

Each unfinished call keeps its arguments and return point alive. Count the deepest active chain, including its base call. Separate branches can reuse space once the previous branch returns.

## Worked example

1. Enter a recursive countdown at 3. <!--3d stack *3-->
2. Call 2 before the first call returns. <!--3d stack 3 *2-->
3. At depth three all previous frames still exist. <!--3d stack 3 2 *1-->
4. After 1 and 2 return their memory is released. Peak depth was three. <!--3d stack +3-->

## Second example

### A halving recursion

5. Suppose each call halves its argument and waits for a result. The outer call still needs its own frame. <!--3d stack *8-->
6. Calls for 8 and 4 are suspended while 2 runs. Both contribute to the current memory use. <!--3d stack 8 4 *2-->
7. The base call at 1 creates the fourth live frame. Returning releases frames one by one, so the peak is logarithmic. <!--3d stack 8 4 2 +1-->

## Cost

O(n) stack space for linear recursion.

## Practice

Compare peak call counts for decrementing from 8 to 1 and halving from 8 to 1.
