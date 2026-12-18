# Deque — Revision Summary

## Key idea

Reconstruct the example from memory. Compare your final answer with the last step.

Push-front moves the head backward before writing.

## Worked example

1. The head points to B at index 1. <!--3d row · *B C ·-->
2. Reserve the preceding slot at index 0. <!--3d row *· B C ·-->
3. Write A. The next removal from the front will return A. <!--3d row +A B C ·-->

## Cost

O(1) time in a ring with free space.

## Review the chapter

- A deque permits insertions and removals at both ends.
- Push-front moves the head backward before writing.
- Push-back extends the deque at its rear.
- Pop-front returns the oldest item when insertions happen at the back.
- Pop-back removes the rear without moving the other items.
- Keep candidate indices in decreasing value order. The front gives the maximum and expired indices leave from the front.

## Practice

- Repeat the Push Front example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
