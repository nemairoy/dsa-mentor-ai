# Heaps & priority queues — Insert

## Key idea

Heap insertion fills the next complete-tree slot and sifts the new value toward the root.

## Reasoning

Appending at the next free slot preserves the complete shape. Only the path from the new leaf to the root can violate the heap rule. Swap upward until the parent is ordered or the new value reaches the root.

## Worked example

1. Append 1 below 5 in a min-heap. <!--3d tree 3 5 7 9 *1-->
2. Swap 1 with 5 because the child is smaller. <!--3d tree 3 *1 7 9 +5-->
3. Swap 1 with 3. The minimum has reached the root. <!--3d tree +1 +3 7 9 5-->

## Second example

### Stop after one swap

4. The next available position is the right child of 7. Inserting here preserves the complete shape. <!--3d tree 2 7 4 8 *5-->
5. Five violates the parent ordering. Exchange it with 7 and compare with its new parent. <!--3d tree 2 *5 4 8 +7-->
6. The root already satisfies the min-heap property. No further upward movement is required. <!--3d tree +2 +5 4 8 +7-->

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

Insert 1 into the min-heap [2, 5, 4, 9]. Give the array after every exchange.
