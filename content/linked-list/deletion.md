# Linked lists — Deletion

## Key idea

Remove a node by linking its predecessor directly to its successor.

## Reasoning

A deletion preserves reachability by linking the predecessor to the removed node’s successor. Removing the head changes the external head reference instead. Removing the tail sets the previous link to null.

## Worked example

1. Find the node B to remove and keep A as its predecessor. <!--3d chain A *B C D-->
2. Read C from B.next before changing any link. <!--3d chain *A ~B *C D-->
3. Set A.next to C. B is no longer on the path from the head. <!--3d chain +A +C D-->

## Second example

### Remove the head

4. Removing A requires changing the head reference because there is no predecessor. <!--3d chain *A B C-->
5. Keep the link to B before releasing the first node. <!--3d chain A *B C-->
6. The list now starts at B. If A had been alone, its successor would have been null. <!--3d chain +B +C-->

## Cost

O(1) time given the preceding node.

## Practice

Remove the first and then the last node of A → B → C. Which references change?
