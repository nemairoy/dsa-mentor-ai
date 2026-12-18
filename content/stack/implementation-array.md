# Stack — Implementation Array

## Key idea

An array-backed stack tracks a boundary between live elements and free slots.

## Worked example

1. The first two slots are occupied. The next free index is 2. <!--3d row 4 *7 · ·-->
2. Write 9 at index 2 and increment the size. <!--3d row 4 7 *9 ·-->
3. Pop by reducing the size to two. Index 1 is the top again. <!--3d row 4 +7 ~· ·-->

## Cost

O(1) push and pop with available capacity.

## Practice

- Repeat the Implementation Array example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
