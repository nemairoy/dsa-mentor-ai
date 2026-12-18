# Linked List — Insertion

## Key idea

Inserting a node requires preserving the old successor before changing the predecessor.

## Worked example

1. Insert B after A. Save the old successor C. <!--3d chain *A C D-->
2. Set B.next to C and then point A.next at B. <!--3d chain A *B C D-->
3. Following links now visits A, B, C and D. The suffix remains reachable. <!--3d chain +A +B +C D-->

## Cost

O(1) time after locating the predecessor.

## Practice

- Repeat the Insertion example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
