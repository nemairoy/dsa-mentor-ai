# Recursion — Call Stack

## Key idea

Each unfinished call keeps its arguments and return point on a stack.

## Reasoning

A call frame holds local values and the point where execution will resume. The most recent unfinished call must finish first. Separate the downward sequence of calls from the upward sequence of returned values.

## Worked example

1. To compute factorial of 3, suspend the multiplication by 3. <!--3d stack *f3-->
2. Factorial of 2 waits for factorial of 1. <!--3d stack f3 *f2-->
3. The base case returns 1. <!--3d stack f3 f2 *f1-->
4. Resume the middle call and compute 2 × 1. <!--3d stack f3 +2-->
5. Resume the first call and compute 3 × 2. <!--3d stack +6-->

## Second example

### Two suspended additions

6. The addition cannot finish before the smaller call returns. Save the pending 2 in this frame. <!--3d stack *sum2-->
7. The second frame saves 1 and waits for the base result. <!--3d stack sum2 *sum1-->
8. The base case completes without making another call. Its caller can now finish. <!--3d stack sum2 sum1 +sum0-->
9. Pop the base frame and finish the addition waiting one level above it. <!--3d stack sum2 +sum1-->
10. The final waiting frame adds its own value. Return 3 to the original caller. <!--3d stack +sum2-->

## Python example

```python
def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)
print(factorial(3))  # 6
```

## Cost

O(n) call frames for depth n.

## Practice

For a sum through 4, draw the live frames when the base case is reached.
