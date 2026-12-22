# Searching — Search in a rotated array

## Key idea

In a rotated sorted array with distinct values, at least one half of the current interval is sorted.

## Reasoning

With distinct keys, at least one side of a rotated sorted array stays ordered at each split. Identify that side and use its endpoints to decide whether it can contain the target. Repeated equal keys can obscure this test.

## Worked example

1. Search for 7. The middle value is 2, and the right half from 2 to 5 is sorted. <!--3d row 6 7 1 *2 3 4 5-->
2. Seven cannot lie in that sorted half. Keep indices 0 through 2. <!--3d row *6 *7 *1 ~2 ~3 ~4 ~5-->
3. The new middle is index 1. Return it because the value is 7. <!--3d row 6 +7 1 ~2 ~3 ~4 ~5-->

## Second example

### Target before the pivot

4. The left end is smaller than the midpoint, so indices 0 through 2 are ordered. <!--3d row 5 6 *7 1 3-->
5. Six lies inside that range. Drop the midpoint and the rotated suffix. <!--3d row *5 *6 ~7 ~1 ~3-->
6. The midpoint of indices 0 and 1 rounds down to 0. Its value is too small. <!--3d row *5 6 ~7 ~1 ~3-->
7. Only index 1 remains. Comparing its value confirms the result. <!--3d row ~5 +6 ~7 ~1 ~3-->

## Python example

```python
def search_rotated(items, target):
    left, right = 0, len(items) - 1

    while left <= right:
        middle = left + (right - left) // 2
        if items[middle] == target:
            return middle

        if items[left] <= items[middle]:  # left half is sorted
            if items[left] <= target < items[middle]:
                right = middle - 1
            else:
                left = middle + 1
        else:  # right half is sorted
            if items[middle] < target <= items[right]:
                left = middle + 1
            else:
                right = middle - 1

    return -1
print(search_rotated([6, 7, 1, 2, 3, 4, 5], 7))  # 1
```

## Cost

O(log n) time and O(1) extra space for distinct values.

## Practice

Find 1 in [4, 5, 6, 7, 0, 1, 2]. Mark the sorted half at each split.
