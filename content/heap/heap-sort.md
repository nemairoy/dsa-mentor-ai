# Heaps & priority queues — Heap Sort

## Key idea

A max-heap repeatedly transfers its largest value into a growing sorted suffix.

## Reasoning

A max-heap supplies the largest remaining key. Move it to the end of the active region, shorten that region and restore the heap. The sorted suffix grows from right to left and is excluded from later repairs.

## Worked example

1. Move the maximum 8 to the last slot. <!--3d bars *8 4 6 1-->
2. Promote 6 above 1, then extract 6 to the next slot. <!--3d bars *1 4 *6 +8-->
3. Repair the last two values into the heap [4, 1]. <!--3d bars *1 *4 +6 +8-->
4. Move 4 to the end of the remaining heap. The output is ascending. <!--3d bars +1 +4 +6 +8-->

## Second example

### Equal maxima

5. The root and its left child share the maximum. Either copy can occupy the last sorted position. <!--3d bars *6 6 1-->
6. Exchange the root with 1 and shrink the active range. The fixed copy of 6 is outside the heap. <!--3d bars *1 *6 +6-->
7. Promote the second copy of 6. It now leads the remaining heap. <!--3d bars *6 1 +6-->
8. Exchange the last active pair. Both copies survive the sort. <!--3d bars +1 +6 +6-->

## Python example

```python
def sift(a, i, end):
    while 2 * i + 1 < end:
        child = 2 * i + 1
        if child + 1 < end and a[child + 1] > a[child]:
            child += 1
        if a[i] >= a[child]:
            break
        a[i], a[child] = a[child], a[i]
        i = child
a = [8, 4, 6, 1]
for i in reversed(range(len(a) // 2)):
    sift(a, i, len(a))
for end in range(len(a) - 1, 0, -1):
    a[0], a[end] = a[end], a[0]
    sift(a, 0, end)
print(a)  # [1, 4, 6, 8]
```

## Cost

O(n log n) time and O(1) iterative auxiliary space.

## Practice

Given the max-heap [9, 6, 4, 2], record the array and active size after the first extraction and repair.
