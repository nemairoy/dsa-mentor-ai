# Deque — Pop Front

## Key idea

Pop-front returns the oldest item when insertions happen at the back.

## Worked example

1. Read the head A. <!--3d row *A B C-->
2. Advance the head by one and reduce the size. <!--3d row ~· *B C-->
3. Return A. The remaining two items start with B. <!--3d row ~· +B C-->

## Cost

O(1) time.

## Practice

- Repeat the Pop Front example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
