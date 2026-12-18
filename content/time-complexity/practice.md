# Time Complexity — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

A dynamic array pays for occasional copying by doubling its capacity. The total copies form a geometric sum.

## Worked example

1. Capacity two is full. The next append needs a larger buffer. <!--3d row *A B-->
2. Double to four, copy two items and write C. <!--3d row +A +B *C ·-->
3. Appending D uses the spare slot without copying. <!--3d row A B C *D-->
4. Grow to eight. Copying 2 + 4 items across these expansions is linear in the final capacity. <!--3d row +A +B +C +D *E · · ·-->

## Cost

O(1) amortized append and O(n) worst-case append.

## Practice

- Repeat the Amortized Time example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
