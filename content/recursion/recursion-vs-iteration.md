# Recursion — Recursion vs. iteration

## Key idea

An iterative loop can replace a linear chain of recursive calls by keeping the evolving state explicitly.

## Reasoning

An iterative loop can store changing arguments and an accumulator explicitly. A recursive implementation may also keep pending work on the call stack. Compare both results on a base case before comparing their storage costs.

## Worked example

1. Sum down from 3 with total zero. <!--3d row *3 0-->
2. Update the total in place instead of suspending another call. <!--3d row *2 +3-->
3. Two more units join the total while the counter decreases. <!--3d row *1 +5-->
4. The counter reaches zero. The loop returns 6 using two variables. <!--3d row ~0 +6-->

## Second example

### A loop with no work

5. Compare iterative and recursive sums on an empty range. Zero is the sum of no terms. <!--3d row *0 0-->
6. The loop condition fails before the first iteration. The accumulator stays at its initial value. <!--3d row ~0 *0-->
7. A recursive implementation returns immediately on this same input. Both versions agree without any additions. <!--3d row +0 +0-->

## Python example

```python
n, total = 3, 0
while n:
    total += n
    n -= 1
print(total)  # 6
```

## Cost

O(n) time for either approach and O(1) extra space for the loop.

## Practice

Trace the loop and recursive versions for n = 4 and compare their maximum number of active frames.
