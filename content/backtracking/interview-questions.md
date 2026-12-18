# Backtracking — Interview Questions

## Key idea

Explain your choice aloud. What condition makes each move safe, and when would it fail?

A Sudoku candidate must be absent from its row, column and box. The same rule works on this four-by-four mini board with two-by-two boxes.

## Worked example

1. The first row lacks 2. Check column two and the top-left box before placing it. <!--3d grid 1 *· 3 4 3 4 1 2 2 1 4 3 4 3 2 ·-->
2. The last row still needs 1. The last column and lower-right box both allow it. <!--3d grid 1 +2 3 4 3 4 1 2 2 1 4 3 4 3 2 *·-->
3. Every row, column and box now contains each digit once. An empty candidate set would require backtracking. <!--3d grid 1 +2 3 4 3 4 1 2 2 1 4 3 4 3 2 +1-->

## Cost

At most O(9ᵉ) search nodes for e blanks on a standard board.

## Interview prompts

- What would you check before applying Sudoku Solver?
- What changes if the input doubles?
- Which assumption would you test first?

## Practice

- Repeat the Sudoku Solver example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
