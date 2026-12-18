# Heap — Insert

## Key idea

Heap insertion fills the next complete-tree slot and sifts the new value toward the root.

## Worked example

1. Append 1 below 5 in a min-heap. <!--3d tree 3 5 7 9 *1-->
2. Swap 1 with 5 because the child is smaller. <!--3d tree 3 *1 7 9 +5-->
3. Swap 1 with 3. The minimum has reached the root. <!--3d tree +1 +3 7 9 5-->

## Python example

```python
import heapq
heap = [3, 5, 7, 9]
heapq.heappush(heap, 1)
print(heap)  # [1, 3, 7, 9, 5]
```

## Cost

O(log n) time.

## Practice

- Repeat the Insert example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
