# Time Complexity — Introduction

## Key idea

Trace the first move and identify the rule behind it.

Constant time means the number of operations stays bounded as input grows.

## Worked example

1. Read element 1 by its array offset. <!--3d row 2 *5 9-->
2. Append two elements. The requested offset is unchanged. <!--3d row 2 *5 9 4 8-->
3. Even after another append a single indexed read returns 5. <!--3d row 2 +5 9 4 8 7-->

## Cost

Θ(1) time.

## What comes next

- Linear Time — A full scan performs a bounded amount of work per element.
- Logarithmic Time — Repeatedly dividing a positive size by two creates a logarithmic number of levels.
- Quadratic Time — A nested loop that visits every ordered pair performs n operations for each of n outer iterations.
- N Log N Time — Linear work repeated across logarithmically many levels gives n log n growth.
- Amortized Time — A dynamic array pays for occasional copying by doubling its capacity. The total copies form a geometric sum.

## Practice

- Repeat the Constant Time example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
