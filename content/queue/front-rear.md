# Queue — Front Rear

## Key idea

The front identifies the next departure and the rear identifies the latest arrival.

## Worked example

1. Read A at the front. <!--3d row *A B C-->
2. Read C at the rear. Neither read changes the queue. <!--3d row A B *C-->
3. Dequeue A and enqueue D. The endpoints are now B and D. <!--3d row ~· +B C +D-->

## Cost

O(1) time for either end.

## Practice

- Repeat the Front Rear example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
