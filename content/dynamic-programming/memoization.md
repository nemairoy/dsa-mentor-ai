# Dynamic Programming — Memoization

## Key idea

Memoization stores each requested result so a later call can return it immediately.

## Worked example

1. Seed Fibonacci entries F0 = 0 and F1 = 1. Request F4. <!--3d row +0 +1 · · ·-->
2. The recursive descent reaches F2. Save 0 + 1 = 1. <!--3d row +0 +1 *1 · ·-->
3. Save F3 = F2 + F1 = 2. <!--3d row +0 +1 +1 *2 ·-->
4. F4 reuses the cached F2 and adds F3 to get 3. <!--3d row +0 +1 +1 +2 +3-->

## Python example

```python
from functools import cache
@cache
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)
print(fib(4))  # 3
```

## Cost

O(n) time and O(n) space.

## Practice

- Repeat the Memoization example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
