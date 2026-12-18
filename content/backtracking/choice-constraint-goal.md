# Backtracking — Choice Constraint Goal

## Key idea

Backtracking makes a choice, checks constraints and undoes it before trying the next option.

## Worked example

1. Build a two-letter string using A and B without repetition. <!--3d tree *∅ A B AA AB-->
2. Choose A. A second A violates the constraint, so skip AA. <!--3d tree ∅ *A B ~AA AB-->
3. Choose B instead. AB meets the goal. Undo both choices to explore the B branch. <!--3d tree ∅ +A B ~AA +AB-->

## Cost

O(bᵈ) candidate visits in a full tree of branching factor b and depth d.

## Practice

- Repeat the Choice Constraint Goal example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
