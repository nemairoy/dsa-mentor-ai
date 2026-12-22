# Backtracking — N-Queens

## Key idea

Place one queen per row while excluding used columns and both diagonals.

## Reasoning

Choosing one queen per row removes row conflicts. A proposed square must also avoid occupied columns and both diagonal identifiers, row minus column and row plus column. Undo all three marks when backing out.

## Worked example

1. On a four-by-four board choose column 2 in the first row, counting from one. <!--3d grid ~· *Q ~· ~· · · · · · · · · · · · ·-->
2. The first queen blocks columns 1, 2 and 3 in row two. Only column 4 is safe. <!--3d grid · +Q · · ~· ~· ~· *Q · · · · · · · ·-->
3. The third queen can occupy column 1 without sharing a diagonal. <!--3d grid · +Q · · · · · +Q *Q · · · · · · ·-->
4. Column 3 completes the last row. All four columns and both sets of diagonals are conflict-free. <!--3d grid · +Q · · · · · +Q +Q · · · · · +Q ·-->

## Second example

### A failed first column

5. Try the top-left square. Its column and diagonal exclude two squares in the second row. <!--3d grid *Q · · · ~· ~· · · ~· · ~· · ~· · · ~·-->
6. A second queen in column 3 blocks every position left in row 3. Undo that choice. <!--3d grid +Q · · · · · *Q · ~· ~· ~· ~· · · · ·-->
7. The second queen moves to column 4, forcing the third into column 2. The last row is now blocked. <!--3d grid +Q · · · · · · *Q · *Q · · ~· ~· ~· ~·-->
8. Both continuations of the corner failed. Remove the later queens and move the first queen one square right. <!--3d grid · *Q · · · · · · · · · · · · · ·-->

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

Place a queen at row 1, column 2 on a four-by-four board. List the safe columns in row 2.
