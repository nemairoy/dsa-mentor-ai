# Searching — Interview Questions

## Key idea

Explain your choice aloud. What condition makes each move safe, and when would it fail?

In a rotated sorted array with distinct values, at least one half of the current interval is sorted.

## Worked example

1. Search for 7. The middle value is 2, and the right half from 2 to 5 is sorted. <!--3d row 6 7 1 *2 3 4 5-->
2. Seven cannot lie in that sorted half. Keep indices 0 through 2. <!--3d row *6 *7 *1 ~2 ~3 ~4 ~5-->
3. The new middle is index 1. Return it because the value is 7. <!--3d row 6 +7 1 ~2 ~3 ~4 ~5-->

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

## Interview prompts

- What would you check before applying Search In Rotated Array?
- What changes if the input doubles?
- Which assumption would you test first?

## Practice

- Repeat the Search In Rotated Array example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
