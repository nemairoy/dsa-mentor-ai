# Algorithm analysis — Big O, Ω and Θ

## Key idea

Asymptotic notation describes how a cost grows beyond a threshold. Constants can change the measured time without changing the growth class.

## Reasoning

Big O places an eventual upper bound on work. Big Ω places a lower bound. When the same growth function works on both sides, Θ describes the tight rate. None of these symbols alone decides whether the cost is best-case or worst-case.

## Worked example

1. For n = 1 the expression 3n + 2 gives 5 operations. <!--3d bars *1 2 4-->
2. For n = 2 the cost is 8. The fixed overhead stays at 2. <!--3d bars 1 *2 4-->
3. For n = 4 the cost is 14. For every n ≥ 1, 3n ≤ 3n + 2 ≤ 5n, proving linear growth. <!--3d bars 1 2 +4-->

## Second example

### Compare growth rates

4. The bars show the square term for increasing input sizes. Compare it with a smaller linear term. <!--3d bars *4 9 16-->
5. At n = 3 the linear term is already smaller than the square. For all n ≥ 1, n ≤ n². <!--3d bars 4 *9 16-->
6. The square gives a lower bound and twice the square gives an upper bound. Together they prove Θ(n²). <!--3d bars 4 9 +16-->

## Cost

Θ(n) growth for 3n + 2 operations.

## Practice

Find constants that bound 4n + 3 above and below by multiples of n for n ≥ 1.
