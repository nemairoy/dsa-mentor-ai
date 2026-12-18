# Number Theory — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

For coprime moduli the Chinese remainder theorem gives a unique solution modulo their product.

## Worked example

1. List values congruent to 2 modulo 3 in the range 0 through 14. <!--3d row *2 5 8 11 14-->
2. Require remainder 3 modulo 5 as well. Only 8 qualifies. <!--3d row ~2 ~5 *8 ~11 ~14-->
3. All solutions have the form 8 + 15k because 3 × 5 = 15. <!--3d row +8 +15-->

## Cost

O(log min(m, n)) Euclidean steps to combine two coprime moduli.

## Practice

- Repeat the Chinese Remainder Theorem example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
