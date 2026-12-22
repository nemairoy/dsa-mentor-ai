# Linked lists — Slow and fast pointers

## Key idea

Two pointers moving at different speeds reveal the midpoint without counting nodes first.

## Reasoning

When fast has advanced twice as many links as slow, reaching the end places slow near the midpoint. Decide which middle an even list should return before choosing the starting offset and loop guard.

## Worked example

1. Start both pointers at 1. <!--3d chain *1 2 3 4 5-->
2. Slow advances to 2 while fast advances twice to 3. <!--3d chain 1 *2 *3 4 5-->
3. Fast reaches the last node. Slow is on the middle value 3. <!--3d chain 1 2 +3 4 *5-->

## Second example

### Even length

4. For an even number of nodes there are two middle choices. Start both pointers at the head. <!--3d chain *A B C D-->
5. Fast still has a successor, so the usual two-hop loop runs once more. <!--3d chain A *B *C D-->
6. Fast passes the tail. Slow has taken two steps and now selects the later of B and C. <!--3d chain A B +C D-->

## Cost

O(n) time and O(1) extra space.

## Practice

Trace both pointers for lists of four and five nodes with both pointers starting at the head.
