# Linked List — Introduction

## Key idea

Trace the first move and identify the rule behind it.

A singly linked node holds a value and a reference to its successor.

## Worked example

1. Head points to the node holding 7. <!--3d chain *7 2 9-->
2. Follow next to the node holding 2. Physical addresses need not be adjacent. <!--3d chain 7 *2 9-->
3. The final node has a null next pointer. <!--3d chain 7 2 +9-->

## Cost

O(1) per link access.

## What comes next

- Traversal — Traversal follows one next pointer at a time until it reaches null.
- Insertion — Inserting a node requires preserving the old successor before changing the predecessor.
- Deletion — Remove a node by linking its predecessor directly to its successor.
- Search — Linked-list search compares the current node before advancing the pointer.
- Reverse List — Reverse one link at a time after saving the unread suffix. The previous pointer becomes the new head.
- Slow Fast Pointer — Two pointers moving at different speeds reveal the midpoint without counting nodes first.
- Cycle Detection — Floyd’s cycle test advances slow once and fast twice. A meeting after movement proves there is a cycle.

## Practice

- Repeat the Node Structure example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
