# Sorting — Merge Sort

## Key idea

Merge sort splits the input into halves and merges sorted runs by choosing the smaller front element.

## Worked example

1. Split [5, 1, 4, 2] into two halves. Split the left pair into singletons. <!--3d bars *5 *1 4 2-->
2. Merge 5 and 1 in ascending order. Now split and merge the right pair. <!--3d bars +1 +5 *4 *2-->
3. Compare the heads of [1, 5] and [2, 4]. Move 1 into the output. <!--3d bars *1 5 *2 4-->
4. Two is smaller than 5. Move 2 next. <!--3d bars +1 *5 *2 4-->
5. Choose 4 before 5. The right run is exhausted. <!--3d bars +1 +2 *5 *4-->
6. Append the remaining 5. Each input has been consumed exactly once. <!--3d bars +1 +2 +4 +5-->

## Python example

```python
def merge_sort(a):
    if len(a) <= 1:
        return a
    mid = len(a) // 2
    left = merge_sort(a[:mid])
    right = merge_sort(a[mid:])
    result = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i]); i += 1
        else:
            result.append(right[j]); j += 1
    return result + left[i:] + right[j:]

print(merge_sort([5, 1, 4, 2]))  # [1, 2, 4, 5]
```

## Cost

O(n log n) time and O(n) peak auxiliary space.

## Practice

- Repeat the Merge Sort example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
