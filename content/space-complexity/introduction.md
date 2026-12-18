# Space Complexity — Introduction

## Key idea

Trace the first move and identify the rule behind it.

Auxiliary space counts working memory beyond the supplied input and any separately counted output.

## Worked example

1. Remember one running maximum, initially 4. <!--3d row *4 1 7-->
2. One cannot improve the maximum. No second array is allocated. <!--3d row 4 *1 7-->
3. Replace the maximum with 7. The number of working variables stayed constant. <!--3d row 4 1 +7-->

## Cost

O(1) auxiliary space.

## What comes next

- Input Space — Input storage is the memory already occupied by the values the algorithm receives.
- Recursion Stack — Count simultaneous unfinished calls to measure recursion memory.
- In Place Algorithms — An in-place reversal reuses the input buffer and a constant number of temporary variables.
- Space Time Tradeoff — A lookup table saves repeated search work by spending memory once.

## Practice

- Repeat the Auxiliary Space example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
