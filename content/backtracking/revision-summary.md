# Backtracking — Revision Summary

## Key idea

Reconstruct the example from memory. Compare your final answer with the last step.

Each input element has two possible decisions, include it or leave it out.

## Worked example

1. Enumerate subsets of A and B. First decide whether to include A. <!--3d tree *∅ skip take ∅ B A AB-->
2. Without A, excluding or including B produces the empty set and {B}. <!--3d tree ∅ *skip take +∅ +B-->
3. With A, the same two decisions produce {A} and {A, B}. There are four subsets. <!--3d tree ∅ +skip *take +∅ +B +A +AB-->

## Python example

```python
def subsets(text, path=""):
    if not text:
        yield path
        return
    yield from subsets(text[1:], path)
    yield from subsets(text[1:], path + text[0])
print(list(subsets("AB")))  # ['', 'B', 'A', 'AB']
```

## Cost

O(n·2ⁿ) time to copy every subset and O(n) recursion space.

## Review the chapter

- Backtracking makes a choice, checks constraints and undoes it before trying the next option.
- Each input element has two possible decisions, include it or leave it out.
- A permutation uses every element once. Each level chooses the next unused element.
- With positive candidates, subtract each chosen value from the remaining sum. Reuse the same or a later candidate to avoid duplicates.
- Place one queen per row while excluding used columns and both diagonals.
- A Sudoku candidate must be absent from its row, column and box. The same rule works on this four-by-four mini board with two-by-two boxes.
- Pruning is safe only when no continuation of a partial choice can meet the goal.

## Practice

- Repeat the Subsets example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
