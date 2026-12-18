# Big Theta — Interview Questions

## Key idea

Explain your choice aloud. What condition makes each move safe, and when would it fail?

Visiting a full n-by-n grid gives both a lower and an upper bound of n² cell visits.

## Worked example

1. Two columns are visited in row one. <!--3d grid *1 *2 3 4-->
2. Row two also requires two visits. <!--3d grid +1 +2 *3 *4-->
3. Every cell was visited once. The same reasoning gives n × n for any side length n. <!--3d grid +1 +2 +3 +4-->

## Cost

Θ(n²) time when every pair is processed.

## Interview prompts

- What would you check before applying Examples?
- What changes if the input doubles?
- Which assumption would you test first?

## Practice

- Repeat the Examples example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
