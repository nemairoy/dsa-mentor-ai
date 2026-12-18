# Mathematics — Introduction

## Key idea

Trace the first move and identify the rule behind it.

The GCD is the largest common divisor. For positive integers the LCM is their product divided by the GCD.

## Worked example

1. Find the GCD and LCM of 12 and 18. <!--3d row *12 *18-->
2. Divide 18 by 12 to leave 6. Twelve divides evenly by 6, giving GCD 6. <!--3d row 12 18 *6-->
3. Compute (12 ÷ 6) × 18 = 36 for the LCM. Dividing first reduces overflow risk. <!--3d row +6 +36-->

## Cost

O(log min(a, b)) remainder steps for positive integers.

## What comes next

- Modular Arithmetic — Modular arithmetic groups integers by their remainder after division by a positive modulus.
- Prime Checking — A composite number has a factor no larger than its square root, so testing larger candidates is unnecessary.
- Sieve Of Eratosthenes — The sieve marks multiples of each prime, beginning at its square because smaller multiples were covered earlier.
- Combinatorics — A combination counts unordered choices. Divide ordered selections by the number of permutations of each selection.
- Fast Exponentiation — Binary exponentiation squares the base while halving the exponent. An odd exponent contributes one factor to the result.

## Practice

- Repeat the Gcd Lcm example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
