# Linked lists — Insertion

## Key idea

Inserting a node requires preserving the old successor before changing the predecessor.

## Reasoning

Save the successor first. Point the new node to that successor, then change the predecessor to point at the new node. Once the predecessor is known, insertion changes a fixed number of links.

## Worked example

1. Insert B after A. Save the old successor C. <!--3d chain *A C D-->
2. Set B.next to C and then point A.next at B. <!--3d chain A *B C D-->
3. Following links now visits A, B, C and D. The suffix remains reachable. <!--3d chain +A +B +C D-->

## Second example

### Insert at the head

4. Insert A before B. There is no predecessor to update at the beginning of the list. <!--3d chain *B C-->
5. The new node exists separately. The old head still gives access to B and C. <!--3d chain *A B C@12-->
6. Connect A to the old head before replacing the reference that leads to the list. <!--3d chain *A +B C-->
7. Traversal now starts at A. No existing node had to move or be copied. <!--3d chain +A +B +C-->

## Cost

O(1) time after locating the predecessor.

## Practice

Insert X after B in A → B → C. Draw the chain after each pointer assignment.
