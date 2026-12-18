# Queue — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

A linked queue removes at the head and appends through a tail pointer.

## Worked example

1. Head A points to tail B. <!--3d chain *A B-->
2. Link B to C and make C the tail. <!--3d chain A B *C-->
3. Move the head to B to remove A. If the last item leaves, clear the tail too. <!--3d chain +B C-->

## Cost

O(1) per operation with both endpoints.

## Practice

- Repeat the Implementation Linked List example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
