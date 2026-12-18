# Time Complexity — Logarithmic Time

## Key idea

Repeatedly dividing a positive size by two creates a logarithmic number of levels.

## Worked example

1. Start with eight candidates. <!--3d bars *8 4 2 1-->
2. One decision halves eight to four. <!--3d bars ~8 *4 2 1-->
3. Another halves four to two. <!--3d bars ~8 ~4 *2 1-->
4. Three halvings reach one, because 2³ = 8. <!--3d bars ~8 ~4 ~2 +1-->

## Cost

Θ(log n) time for repeated halving.

## Practice

- Repeat the Logarithmic Time example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
