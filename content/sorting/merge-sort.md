# Sorting — Merge Sort

## Key idea

Merge sort splits the input into halves and merges sorted runs by choosing the smaller front element.

## Reasoning

Split until each run holds at most one element. During a merge, the smallest remaining element has to be at the head of one run. Taking the left item on equality preserves the order of ties.

## Worked example

1. Split [5, 1, 4, 2] into two halves. Split the left pair into singletons. <!--3d bars *5 *1 4 2-->
2. Merge 5 and 1 in ascending order. Now split and merge the right pair. <!--3d bars +1 +5 *4 *2-->
3. Compare the heads of [1, 5] and [2, 4]. Move 1 into the output. <!--3d bars *1 5 *2 4-->
4. Two is smaller than 5. Move 2 next. <!--3d bars +1 *5 *2 4-->
5. Choose 4 before 5. The right run is exhausted. <!--3d bars +1 +2 *5 *4-->
6. Append the remaining 5. Each input has been consumed exactly once. <!--3d bars +1 +2 +4 +5-->

## Second example

### Merge unequal runs

7. Merge two sorted runs. One beats 2, so transfer it first and advance only the right cursor. <!--3d bars *2 6 *1 3 5-->
8. The smallest unconsumed value from the left now wins. The right cursor stays at 3. <!--3d bars +1 *2 6 *3 5-->
9. Six remains the only left item. Keep it available for another comparison. <!--3d bars +1 +2 *6 *3 5-->
10. After moving 5, the right run is empty. No further comparison is needed. <!--3d bars +1 +2 +3 *6 *5-->
11. Copy the remaining 6. The total number of output writes equals the lengths of both runs combined. <!--3d bars +1 +2 +3 +5 +6-->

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

Merge [1, 4, 7] with [2, 4]. Record which run supplies each output position.
