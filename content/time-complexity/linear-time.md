# Time Complexity — Linear Time

## Key idea

A full scan performs a bounded amount of work per element.

## Worked example

1. Initialize the count of positive entries. One visit counts 1. <!--3d row *1 2 3-->
2. Another visit counts 2. <!--3d row +1 *2 3-->
3. Three entries take three visits. Doubling the entries doubles the visits. <!--3d row +1 +2 +3-->

## Cost

Θ(n) time and Θ(1) extra space.

## Practice

- Repeat the Linear Time example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
