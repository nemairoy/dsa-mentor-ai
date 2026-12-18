# Backtracking — Introduction

## Key idea

Trace the first move and identify the rule behind it.

Backtracking makes a choice, checks constraints and undoes it before trying the next option.

## Worked example

1. Build a two-letter string using A and B without repetition. <!--3d tree *∅ A B AA AB-->
2. Choose A. A second A violates the constraint, so skip AA. <!--3d tree ∅ *A B ~AA AB-->
3. Choose B instead. AB meets the goal. Undo both choices to explore the B branch. <!--3d tree ∅ +A B ~AA +AB-->

## Cost

O(bᵈ) candidate visits in a full tree of branching factor b and depth d.

## What comes next

- Subsets — Each input element has two possible decisions, include it or leave it out.
- Permutations — A permutation uses every element once. Each level chooses the next unused element.
- Combination Sum — With positive candidates, subtract each chosen value from the remaining sum. Reuse the same or a later candidate to avoid duplicates.
- N Queens — Place one queen per row while excluding used columns and both diagonals.
- Sudoku Solver — A Sudoku candidate must be absent from its row, column and box. The same rule works on this four-by-four mini board with two-by-two boxes.
- Pruning — Pruning is safe only when no continuation of a partial choice can meet the goal.

## Practice

- Repeat the Choice Constraint Goal example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
