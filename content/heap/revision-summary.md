# Heap — Revision Summary

## Key idea

Reconstruct the example from memory. Compare your final answer with the last step.

A zero-based heap stores siblings next to each other in level order.

## Worked example

1. The root occupies slot 0. <!--3d row *2 5 3 9 7-->
2. Children of slot i are at 2i + 1 and 2i + 2, here 1 and 2. <!--3d row 2 *5 *3 9 7-->
3. Slot 1 has children at 3 and 4. Their parent is floor((i − 1) / 2). <!--3d row 2 +5 3 *9 *7-->

## Cost

O(1) time per parent or child calculation.

## Review the chapter

- A min-heap is a complete tree where each parent is no greater than either child.
- A zero-based heap stores siblings next to each other in level order.
- Heap insertion fills the next complete-tree slot and sifts the new value toward the root.
- Extract the root, replace it with the last leaf and sift down toward the better-priority child.
- Build a heap from the last internal node upward. Most nodes are near the leaves and move only a short distance.
- A priority queue serves the most urgent entry first. Here smaller numbers are more urgent.
- A max-heap repeatedly transfers its largest value into a growing sorted suffix.

## Practice

- Repeat the Array Representation example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
