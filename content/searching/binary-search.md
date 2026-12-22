# Searching — Binary Search

## Key idea

Binary search halves a sorted candidate interval. Every discarded value is provably too small or too large.

## Reasoning

Keep all possible matches inside an inclusive interval. Sorted order lets one failed probe remove the midpoint and a whole side. Advancing past the tested position guarantees progress even when the interval contains a single value.

## Worked example

1. Find 8 in the sorted array. The inclusive search interval runs from index 0 to 4. <!--3d row *1 *3 *5 *8 *12-->
2. Compute the midpoint as 0 + (4 − 0) ÷ 2, rounded down. Index 2 contains 5. <!--3d row 1 3 *5 8 12-->
3. Five is less than 8. Sorted order rules out indices 0 through 2, so set left to 3. <!--3d row ~1 ~3 ~5 *8 *12-->
4. The new midpoint is 3. Its value equals 8, so return index 3 after two comparisons. <!--3d row ~1 ~3 ~5 +8 12-->

## Second example

### Between two values

5. Round the midpoint down to index 1. Its value 4 is smaller than 6. <!--3d row 1 *4 7 9-->
6. Eliminate indices 0 and 1. The midpoint of the remaining interval holds 7, which is too large. <!--3d row ~1 ~4 *7 9-->
7. Drop index 2 and everything after it. The boundaries have crossed with no value left to compare. <!--3d row ~1 ~4 ~7 ~9-->
8. Six would fit between 4 and 7, but an exact search must return the missing-value sentinel. <!--3d row ~1 ~4 ~7 ~9-->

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

## Practice

Search [1, 3, 5, 8, 12] for 6. Record left, midpoint and right until the interval is empty.
