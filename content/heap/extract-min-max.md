# Heaps & priority queues — Extract min and max

## Key idea

Extract the root, replace it with the last leaf and sift down toward the better-priority child.

## Reasoning

Replace the removed root with the last active leaf to keep the shape compact. Sift it downward with the smaller child in a min-heap or the larger child in a max-heap. The promoted child must satisfy both comparisons.

## Worked example

1. Save minimum 2 and move the last value 7 to the root. <!--3d tree *2 5 3 9 7-->
2. Choose 3, the smaller child, to replace 7. <!--3d tree *7 5 *3 9-->
3. Seven is now a leaf. Return 2. A max-heap would choose the larger child. <!--3d tree +3 5 +7 9-->

## Second example

### Extract until one remains

4. Record the root before moving the last leaf into the vacant position. <!--3d tree *1 4 3-->
5. There is no right child and the left child is larger. Three stays at the root. <!--3d tree *3 4-->
6. Move the final leaf 4 to the root after saving 3. A singleton needs no repair. <!--3d tree +4-->

## Python example

```python
import heapq
heap = [2, 5, 3, 9, 7]
print(heapq.heappop(heap), heap)  # 2 [3, 5, 7, 9]
```

## Cost

O(log n) time.

## Practice

Extract the minimum from [1, 3, 2, 7, 8, 4]. Show which child moves up first.
