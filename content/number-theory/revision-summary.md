# Number Theory — Revision Summary

## Key idea

Reconstruct the example from memory. Compare your final answer with the last step.

Euclid’s algorithm preserves the common divisors when (a, b) becomes (b, a mod b).

## Worked example

1. Compute the remainder of 48 divided by 18, which is 12. <!--3d row *48 *18-->
2. Replace the pair. Eighteen divided by 12 leaves 6. <!--3d row *18 *12-->
3. Twelve divides evenly by 6. <!--3d row *12 *6-->
4. The second argument is zero. Return the first, 6. <!--3d row +6 ~0-->

## Python example

```python
a, b = 48, 18
while b:
    a, b = b, a % b
print(a)  # 6
```

## Cost

O(log min(a, b)) remainder steps for positive inputs.

## Review the chapter

- An integer d divides n exactly when d is nonzero and the remainder is zero.
- Euclid’s algorithm preserves the common divisors when (a, b) becomes (b, a mod b).
- Marking multiples once for a whole interval avoids trial division for every query.
- Divide out each candidate completely before advancing to the next possible prime factor.
- A modular inverse exists exactly when the number and modulus are coprime.
- For coprime moduli the Chinese remainder theorem gives a unique solution modulo their product.

## Practice

- Repeat the Gcd Euclid example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
