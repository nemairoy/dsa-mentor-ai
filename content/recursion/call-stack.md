# Recursion — Call Stack

## Key idea

Each unfinished call keeps its arguments and return point on a stack.

## Worked example

1. To compute factorial of 3, suspend the multiplication by 3. <!--3d stack *f3-->
2. Factorial of 2 waits for factorial of 1. <!--3d stack f3 *f2-->
3. The base case returns 1. <!--3d stack f3 f2 *f1-->
4. Resume the middle call and compute 2 × 1. <!--3d stack f3 +2-->
5. Resume the first call and compute 3 × 2. <!--3d stack +6-->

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

- Repeat the Call Stack example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
