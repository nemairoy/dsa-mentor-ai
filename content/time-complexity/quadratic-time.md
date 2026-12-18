# Time Complexity — Quadratic Time

## Key idea

A nested loop that visits every ordered pair performs n operations for each of n outer iterations.

## Worked example

1. The first outer iteration visits three columns. <!--3d grid *1 *2 *3 4 5 6 7 8 9-->
2. The second visits the same number of columns. <!--3d grid +1 +2 +3 *4 *5 *6 7 8 9-->
3. Three rows of three give nine visits. Doubling both dimensions quadruples the work. <!--3d grid +1 +2 +3 +4 +5 +6 +7 +8 +9-->

## Cost

Θ(n²) time.

## Practice

- Repeat the Quadratic Time example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
