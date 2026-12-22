# Dynamic programming — Memoization

## Key idea

Memoization stores each requested result so a later call can return it immediately.

## Reasoning

A memoized function checks its cache before making recursive calls. The key must include every input that can change the result. Distinguish an uncomputed entry from a valid result of zero.

## Worked example

1. Seed Fibonacci entries F0 = 0 and F1 = 1. Request F4. <!--3d row +0 +1 · · ·-->
2. The recursive descent reaches F2. Save 0 + 1 = 1. <!--3d row +0 +1 *1 · ·-->
3. Save F3 = F2 + F1 = 2. <!--3d row +0 +1 +1 *2 ·-->
4. F4 reuses the cached F2 and adds F3 to get 3. <!--3d row +0 +1 +1 +2 +3-->

## Second example

### A warm cache

5. The cache already holds results through F(3). To compute F(4), look up its two dependencies. <!--3d row +0 +1 +1 +2 *·-->
6. Both entries are present. Neither recursive call needs to expand another subtree. <!--3d row 0 1 *1 *2 ·-->
7. Store the sum. A later request for F(4) can now return directly from this slot. <!--3d row 0 1 1 2 +3-->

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

In a cache for F(0) through F(5), explain how an empty marker differs from the result stored for F(0).
