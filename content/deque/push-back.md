# Deque — Push Back

## Key idea

Push-back extends the deque at its rear.

## Worked example

1. The rear currently holds B. <!--3d row A *B · ·-->
2. Reserve the next free slot after B. <!--3d row A B *· ·-->
3. Write C and update the rear. The front stays at A. <!--3d row A B +C ·-->

## Cost

O(1) amortized time.

## Practice

- Repeat the Push Back example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
