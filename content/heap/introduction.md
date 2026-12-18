# Heap — Introduction

## Key idea

Trace the first move and identify the rule behind it.

A min-heap is a complete tree where each parent is no greater than either child.

## Worked example

1. Two is at the root and is no larger than 5 or 3. <!--3d tree *2 5 3 9 7-->
2. Five is no larger than either of its children. <!--3d tree 2 *5 3 *9 *7-->
3. The minimum is 2. Siblings 5 and 3 need no left-to-right ordering. <!--3d tree +2 +5 +3 +9 +7-->

## Cost

O(1) time to inspect the minimum.

## What comes next

- Array Representation — A zero-based heap stores siblings next to each other in level order.
- Insert — Heap insertion fills the next complete-tree slot and sifts the new value toward the root.
- Extract Min Max — Extract the root, replace it with the last leaf and sift down toward the better-priority child.
- Heapify — Build a heap from the last internal node upward. Most nodes are near the leaves and move only a short distance.
- Priority Queue — A priority queue serves the most urgent entry first. Here smaller numbers are more urgent.
- Heap Sort — A max-heap repeatedly transfers its largest value into a growing sorted suffix.

## Practice

- Repeat the Heap Property example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
