# Recursion — Recursive Case

## Key idea

A recursive case reduces the input and explains how to combine the smaller answer.

## Reasoning

Express the answer using a smaller instance of the same problem. Each call must shrink a quantity that cannot decrease forever. On return, combine the smaller answer with the part held by the caller.

## Worked example

1. To sum 1 through 3, save 3 and request the sum through 2. <!--3d stack *3-->
2. Save 2 and request the sum through 1. <!--3d stack 3 *2-->
3. One returns itself, ending the descent. <!--3d stack 3 2 +1-->
4. Combine 2 + 1 to get 3. <!--3d stack 3 +3-->
5. Combine the original 3 with the returned 3 to get 6. <!--3d stack +6-->

## Second example

### Multiply on return

6. Remove the factor 3 and ask for the product of smaller positive integers. <!--3d stack *3-->
7. Save 2 in the next frame. Decreasing by one moves the call toward the stopping condition. <!--3d stack 3 *2-->
8. At one, return the multiplicative identity. No further factors are needed. <!--3d stack 3 2 +1-->
9. The inner multiplication completes and returns 2. <!--3d stack 3 +2-->
10. The original call multiplies its saved factor by the returned value. <!--3d stack +3-->

## Python example

```python
def total(n):
    if n <= 1:
        return n
    return n + total(n - 1)
print(total(3))  # 6
```

## Cost

O(n) time and stack space.

## Practice

Write the chain of calls and returned values for the sum 1 through 4.
