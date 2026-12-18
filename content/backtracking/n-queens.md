# Backtracking — N Queens

## Key idea

Place one queen per row while excluding used columns and both diagonals.

## Worked example

1. On a four-by-four board choose column 2 in the first row, counting from one. <!--3d grid ~· *Q ~· ~· · · · · · · · · · · · ·-->
2. The first queen blocks columns 1, 2 and 3 in row two. Only column 4 is safe. <!--3d grid · +Q · · ~· ~· ~· *Q · · · · · · · ·-->
3. The third queen can occupy column 1 without sharing a diagonal. <!--3d grid · +Q · · · · · +Q *Q · · · · · · ·-->
4. Column 3 completes the last row. All four columns and both sets of diagonals are conflict-free. <!--3d grid · +Q · · · · · +Q +Q · · · · · +Q ·-->

## Python example

```python
def queens(n, cols=()):
    r = len(cols)
    if r == n:
        yield cols
    for c in range(1, n + 1):
        if all(c != prev and abs(c - prev) != r - i
               for i, prev in enumerate(cols)):
            yield from queens(n, cols + (c,))
print(next(queens(4)))  # (2, 4, 1, 3)
```

## Cost

O(n!) upper bound on full placements with column pruning and O(n) auxiliary sets.

## Practice

- Repeat the N Queens example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
