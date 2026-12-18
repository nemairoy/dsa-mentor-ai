# Queue — Implementation Array

## Key idea

Two indices let an array queue advance its front and append at its next free position.

## Worked example

1. The head is at 0 and the next insertion index is 2. <!--3d row *2 5 · ·-->
2. Write 8 at slot 2. Advance the insertion index to 3. <!--3d row 2 5 *8 ·-->
3. Return 2 by advancing the head. The remaining elements stay in place. <!--3d row ~· +5 8 ·-->

## Cost

O(1) per operation within capacity.

## Practice

- Repeat the Implementation Array example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
