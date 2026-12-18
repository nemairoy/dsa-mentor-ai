# Number Theory — Prime Factorization

## Key idea

Divide out each candidate completely before advancing to the next possible prime factor.

## Worked example

1. Begin with 60. The smallest divisor is 2. <!--3d row *60-->
2. Dividing twice by 2 leaves 15. <!--3d row +2 +2 *15-->
3. Divide by 3 to obtain 5. <!--3d row +2 +2 +3 *5-->
4. The remaining 5 is prime. The factorization is 2² × 3 × 5. <!--3d row +2 +2 +3 +5-->

## Cost

O(√n) trial divisions in the worst case.

## Practice

- Repeat the Prime Factorization example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
