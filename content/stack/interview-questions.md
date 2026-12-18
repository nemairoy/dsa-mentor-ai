# Stack — Interview Questions

## Key idea

Explain your choice aloud. What condition makes each move safe, and when would it fail?

A linked stack stores its top at the head, so no tail scan is needed.

## Worked example

1. Head B points to A. <!--3d chain *B A-->
2. Create C with its next pointer set to B, then make C the head. <!--3d chain *C B A-->
3. Pop C by advancing the head to B. The suffix was never copied. <!--3d chain +B A-->

## Cost

O(1) time per push or pop.

## Interview prompts

- What would you check before applying Implementation Linked List?
- What changes if the input doubles?
- Which assumption would you test first?

## Practice

- Repeat the Implementation Linked List example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
