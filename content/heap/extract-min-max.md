# Heap — Extract Min Max

## Key idea

Extract the root, replace it with the last leaf and sift down toward the better-priority child.

## Worked example

1. Save minimum 2 and move the last value 7 to the root. <!--3d tree *2 5 3 9 7-->
2. Choose 3, the smaller child, to replace 7. <!--3d tree *7 5 *3 9-->
3. Seven is now a leaf. Return 2. A max-heap would choose the larger child. <!--3d tree +3 5 +7 9-->

## Python example

```python
import heapq
heap = [2, 5, 3, 9, 7]
print(heapq.heappop(heap), heap)  # 2 [3, 5, 7, 9]
```

## Cost

O(log n) time.

## Practice

- Repeat the Extract Min Max example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
