# Linked List — Interview Questions

## Key idea

Explain your choice aloud. What condition makes each move safe, and when would it fail?

Two pointers moving at different speeds reveal the midpoint without counting nodes first.

## Worked example

1. Start both pointers at 1. <!--3d chain *1 2 3 4 5-->
2. Slow advances to 2 while fast advances twice to 3. <!--3d chain 1 *2 *3 4 5-->
3. Fast reaches the last node. Slow is on the middle value 3. <!--3d chain 1 2 +3 4 *5-->

## Cost

O(n) time and O(1) extra space.

## Interview prompts

- What would you check before applying Slow Fast Pointer?
- What changes if the input doubles?
- Which assumption would you test first?

## Practice

- Repeat the Slow Fast Pointer example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
