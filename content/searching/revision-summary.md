# Searching — Revision Summary

## Key idea

Reconstruct the example from memory. Compare your final answer with the last step.

Binary search halves a sorted candidate interval. Every discarded value is provably too small or too large.

## Worked example

1. Find 8 in the sorted array. The inclusive search interval runs from index 0 to 4. <!--3d row *1 *3 *5 *8 *12-->
2. Compute the midpoint as 0 + (4 − 0) ÷ 2, rounded down. Index 2 contains 5. <!--3d row 1 3 *5 8 12-->
3. Five is less than 8. Sorted order rules out indices 0 through 2, so set left to 3. <!--3d row ~1 ~3 ~5 *8 *12-->
4. The new midpoint is 3. Its value equals 8, so return index 3 after two comparisons. <!--3d row ~1 ~3 ~5 +8 12-->

## Python example

```python
def binary_search(items, target):
    left, right = 0, len(items) - 1

    while left <= right:
        middle = left + (right - left) // 2
        if items[middle] == target:
            return middle
        if items[middle] < target:
            left = middle + 1
        else:
            right = middle - 1

    return -1
print(binary_search([1, 3, 5, 8, 12], 8))  # 3
```

## Cost

O(log n) time and O(1) extra space.

## Review the chapter

- Linear search checks positions in order, so the first match is also the smallest matching index.
- Binary search halves a sorted candidate interval. Every discarded value is provably too small or too large.
- Lower bound finds the first value greater than or equal to a target in a sorted array.
- Upper bound finds the first value strictly greater than a target. Equality moves the left boundary forward.
- In a rotated sorted array with distinct values, at least one half of the current interval is sorted.
- When feasibility changes only once from false to true, binary search can find the smallest feasible answer.

## Practice

- Repeat the Binary Search example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
