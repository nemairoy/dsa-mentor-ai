# Linked List — Deletion

## Key idea

Remove a node by linking its predecessor directly to its successor.

## Worked example

1. Find the node B to remove and keep A as its predecessor. <!--3d chain A *B C D-->
2. Read C from B.next before changing any link. <!--3d chain *A ~B *C D-->
3. Set A.next to C. B is no longer on the path from the head. <!--3d chain +A +C D-->

## Cost

O(1) time given the preceding node.

## Practice

- Repeat the Deletion example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
