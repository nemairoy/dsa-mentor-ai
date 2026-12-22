# Heaps & priority queues — Heapify

## Key idea

Build a heap from the last internal node upward. Most nodes are near the leaves and move only a short distance.

## Reasoning

Every leaf already satisfies heap order. Working backward from the last parent ensures both child subtrees are valid before sifting. Most nodes are close to the leaves, so the total repair distance is linear.

## Worked example

1. Sift 7 down by swapping it with 2. <!--3d tree 9 *7 4 *2 6-->
2. At the root, exchange 9 with the smaller child 2. <!--3d tree *9 *2 4 7 6-->
3. Continue down the left subtree and exchange 9 with 6. <!--3d tree 2 *9 4 7 *6-->
4. Every parent is at most its children. The heap is complete. <!--3d tree +2 +6 +4 +7 +9-->

## Second example

### A valid lower level

5. Bottom-up construction first checks node 3. Its subtree is already valid, so move up to 8. <!--3d tree *8 3 6 4 5-->
6. Eight exceeds both children. Swapping with the smaller one keeps the new root below both subtrees. <!--3d tree *8 *3 6 4 5-->
7. Eight still exceeds a child. Exchange it with 4 to repair the last affected branch. <!--3d tree +3 *8 6 *4 5-->
8. Every internal node now satisfies the heap property. The last two siblings need no sorting. <!--3d tree +3 +4 +6 +8 +5-->

## Python example

```python
import heapq
heap = [9, 7, 4, 2, 6]
heapq.heapify(heap)
print(heap)  # [2, 6, 4, 7, 9]
```

## Cost

O(n) time for bottom-up heap construction.

## Practice

Build a min-heap from [8, 5, 3, 2, 1] starting at the final internal node.
