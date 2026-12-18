# Deque — Push Front

## Key idea

Push-front moves the head backward before writing.

## Worked example

1. The head points to B at index 1. <!--3d row · *B C ·-->
2. Reserve the preceding slot at index 0. <!--3d row *· B C ·-->
3. Write A. The next removal from the front will return A. <!--3d row +A B C ·-->

## Cost

O(1) time in a ring with free space.

## Practice

- Repeat the Push Front example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
