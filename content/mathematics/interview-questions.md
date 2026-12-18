# Mathematics — Interview Questions

## Key idea

Explain your choice aloud. What condition makes each move safe, and when would it fail?

A combination counts unordered choices. Divide ordered selections by the number of permutations of each selection.

## Worked example

1. Choose two of four distinct letters. <!--3d row *A *B C D-->
2. There are four first choices and three second choices, giving 12 ordered pairs. <!--3d row *4 *3 12-->
3. Each pair was counted twice, once in each order. Divide by 2 to get six combinations. <!--3d row 12 2 +6-->

## Cost

O(k) arithmetic steps and O(1) working variables.

## Interview prompts

- What would you check before applying Combinatorics?
- What changes if the input doubles?
- Which assumption would you test first?

## Practice

- Repeat the Combinatorics example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
