# Linked List — Node Structure

## Key idea

A singly linked node holds a value and a reference to its successor.

## Worked example

1. Head points to the node holding 7. <!--3d chain *7 2 9-->
2. Follow next to the node holding 2. Physical addresses need not be adjacent. <!--3d chain 7 *2 9-->
3. The final node has a null next pointer. <!--3d chain 7 2 +9-->

## Cost

O(1) per link access.

## Practice

- Repeat the Node Structure example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
