# Time Complexity — Revision Summary

## Key idea

Reconstruct the example from memory. Compare your final answer with the last step.

A full scan performs a bounded amount of work per element.

## Worked example

1. Initialize the count of positive entries. One visit counts 1. <!--3d row *1 2 3-->
2. Another visit counts 2. <!--3d row +1 *2 3-->
3. Three entries take three visits. Doubling the entries doubles the visits. <!--3d row +1 +2 +3-->

## Cost

Θ(n) time and Θ(1) extra space.

## Review the chapter

- Constant time means the number of operations stays bounded as input grows.
- A full scan performs a bounded amount of work per element.
- Repeatedly dividing a positive size by two creates a logarithmic number of levels.
- A nested loop that visits every ordered pair performs n operations for each of n outer iterations.
- Linear work repeated across logarithmically many levels gives n log n growth.
- A dynamic array pays for occasional copying by doubling its capacity. The total copies form a geometric sum.

## Practice

- Repeat the Linear Time example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
