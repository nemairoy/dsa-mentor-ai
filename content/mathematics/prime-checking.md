# Mathematics — Prime Checking

## Key idea

A composite number has a factor no larger than its square root, so testing larger candidates is unnecessary.

## Worked example

1. Test 29. It is at least 2 and is not even. <!--3d row *2 3 4 5-->
2. Neither 3 nor 4 divides 29 evenly. <!--3d row ~2 *3 *4 5-->
3. Five leaves a remainder too. Since 6² exceeds 29, the number is prime. <!--3d row ~2 ~3 ~4 +5-->

## Python example

```python
from math import isqrt
def prime(n):
    return n >= 2 and all(n % d for d in range(2, isqrt(n) + 1))
print(prime(29))  # True
```

## Cost

O(√n) time and O(1) extra space.

## Practice

- Repeat the Prime Checking example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
