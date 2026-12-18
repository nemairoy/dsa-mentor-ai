# Sorting — Quick Sort

## Key idea

Quicksort partitions around a pivot before sorting the two resulting sides.

## Worked example

1. Use the last value, 3, as pivot. Maintain a prefix smaller than 3. <!--3d bars 5 1 4 *3-->
2. Five stays outside the prefix. One belongs inside, so exchange it with 5. <!--3d bars 5 *1 4 *3-->
3. Four also exceeds 3. Swap the pivot with the first value outside the prefix. <!--3d bars +1 5 4 *3-->
4. The pivot is fixed. Partition the right pair using 5. <!--3d bars 1 +3 *4 *5-->
5. Each remaining part has at most one value. Concatenating them gives sorted order. <!--3d bars +1 +3 +4 +5-->

## Python example

```python
def quick_sort(a, lo, hi):
    if lo >= hi:
        return
    pivot, cut = a[hi], lo
    for i in range(lo, hi):
        if a[i] < pivot:
            a[i], a[cut] = a[cut], a[i]
            cut += 1
    a[hi], a[cut] = a[cut], a[hi]
    quick_sort(a, lo, cut - 1)
    quick_sort(a, cut + 1, hi)
a = [5, 1, 4, 3]
quick_sort(a, 0, len(a) - 1)
print(a)  # [1, 3, 4, 5]
```

## Cost

O(n log n) average time and O(n²) worst case, with O(log n) average recursion depth.

## Practice

- Repeat the Quick Sort example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
