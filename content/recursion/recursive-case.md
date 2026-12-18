# Recursion — Recursive Case

## Key idea

A recursive case reduces the input and explains how to combine the smaller answer.

## Worked example

1. To sum 1 through 3, save 3 and request the sum through 2. <!--3d stack *3-->
2. Save 2 and request the sum through 1. <!--3d stack 3 *2-->
3. One returns itself, ending the descent. <!--3d stack 3 2 +1-->
4. Combine 2 + 1 to get 3. <!--3d stack 3 +3-->
5. Combine the original 3 with the returned 3 to get 6. <!--3d stack +6-->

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

- Repeat the Recursive Case example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
