# Number Theory — Sieve

## Key idea

Marking multiples once for a whole interval avoids trial division for every query.

## Worked example

1. Initialize candidates through 9. Zero and one are excluded. <!--3d row *2 3 4 5 6 7 8 9-->
2. Two eliminates 4, 6 and 8. Three is the next prime. <!--3d row +2 *3 ~4 5 ~6 7 ~8 9-->
3. Three eliminates 9. The remaining entries give constant-time primality checks through 9. <!--3d row +2 +3 ~4 +5 ~6 +7 ~8 ~9-->

## Python example

```python
n = 9
prime = [False, False] + [True] * (n - 1)
for p in range(2, int(n ** 0.5) + 1):
    if prime[p]:
        for x in range(p*p, n + 1, p):
            prime[x] = False
print([i for i, ok in enumerate(prime) if ok])  # [2, 3, 5, 7]
```

## Cost

O(n log log n) time and O(n) space.

## Practice

- Repeat the Sieve example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
