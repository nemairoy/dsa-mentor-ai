# Linked List — Search

## Key idea

Linked-list search compares the current node before advancing the pointer.

## Worked example

1. Search for 8 starting at the head. <!--3d chain *6 3 8-->
2. Six and then 3 fail the comparison. <!--3d chain ~6 *3 8-->
3. The third node matches. Return its reference. <!--3d chain ~6 ~3 +8-->

## Cost

O(n) time and O(1) extra space.

## Practice

- Repeat the Search example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
