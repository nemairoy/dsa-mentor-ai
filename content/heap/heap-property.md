# Heaps & priority queues — Heap Property

## Key idea

A min-heap is a complete tree where each parent is no greater than either child.

## Reasoning

A heap combines a complete binary shape with an order rule along parent-child edges. Following those comparisons upward proves the root is extreme. No comparison forces siblings to be sorted relative to one another.

## Worked example

1. Two is at the root and is no larger than 5 or 3. <!--3d tree *2 5 3 9 7-->
2. Five is no larger than either of its children. <!--3d tree 2 *5 3 *9 *7-->
3. The minimum is 2. Siblings 5 and 3 need no left-to-right ordering. <!--3d tree +2 +5 +3 +9 +7-->

## Second example

### A max-heap

4. For a max-heap, every parent must be at least as large as each child. <!--3d tree *9 4 8 1 3-->
5. Both comparisons under 4 satisfy the rule. The remaining nodes are leaves. <!--3d tree 9 *4 8 *1 *3-->
6. The root dominates every descendant. The two children can occur in either relative order. <!--3d tree +9 +4 +8 +1 +3-->

## Cost

O(1) time to inspect the minimum.

## Practice

Decide whether [1, 6, 2, 8, 7, 4] is a valid zero-based min-heap. Check every parent.
