# Heap — Heapify

## Key idea

Build a heap from the last internal node upward. Most nodes are near the leaves and move only a short distance.

## Worked example

1. Sift 7 down by swapping it with 2. <!--3d tree 9 *7 4 *2 6-->
2. At the root, exchange 9 with the smaller child 2. <!--3d tree *9 *2 4 7 6-->
3. Continue down the left subtree and exchange 9 with 6. <!--3d tree 2 *9 4 7 *6-->
4. Every parent is at most its children. The heap is complete. <!--3d tree +2 +6 +4 +7 +9-->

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

- Repeat the Heapify example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
