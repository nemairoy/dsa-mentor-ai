# Mathematics — Sieve Of Eratosthenes

## Key idea

The sieve marks multiples of each prime, beginning at its square because smaller multiples were covered earlier.

## Worked example

1. List candidates from 2 through 10. Begin with 2. <!--3d row *2 3 4 5 6 7 8 9 10-->
2. Remove even multiples starting at 4. The next unmarked prime is 3. <!--3d row +2 *3 ~4 5 ~6 7 ~8 9 ~10-->
3. Mark 9 starting at 3². No larger prime square fits. The survivors are 2, 3, 5 and 7. <!--3d row +2 +3 ~4 +5 ~6 +7 ~8 ~9 ~10-->

## Python example

```python
n = 10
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

- Repeat the Sieve Of Eratosthenes example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
