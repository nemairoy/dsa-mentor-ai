# Number Theory — Introduction

## Key idea

Trace the first move and identify the rule behind it.

An integer d divides n exactly when d is nonzero and the remainder is zero.

## Worked example

1. Check whether 6 divides 24. <!--3d row *24 *6-->
2. Four complete groups of 6 account for 24. <!--3d row 24 6 *4-->
3. The remainder is zero, so 6 divides 24. <!--3d row 24 6 +0-->

## Cost

O(1) remainder operation on fixed-width integers.

## What comes next

- Gcd Euclid — Euclid’s algorithm preserves the common divisors when (a, b) becomes (b, a mod b).
- Sieve — Marking multiples once for a whole interval avoids trial division for every query.
- Prime Factorization — Divide out each candidate completely before advancing to the next possible prime factor.
- Modular Inverse — A modular inverse exists exactly when the number and modulus are coprime.
- Chinese Remainder Theorem — For coprime moduli the Chinese remainder theorem gives a unique solution modulo their product.

## Practice

- Repeat the Divisibility example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
