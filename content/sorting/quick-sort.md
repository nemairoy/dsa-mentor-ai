# Sorting — Quick Sort

## Key idea

Quicksort partitions around a pivot before sorting the two resulting sides.

## Reasoning

A partition places a pivot between values assigned to the lower and upper groups. Recurse only on the unfinished groups. Repeatedly choosing an extreme pivot leaves nearly the whole input for the next call, creating quadratic work.

## Worked example

1. Use the last value, 3, as pivot. Maintain a prefix smaller than 3. <!--3d bars 5 1 4 *3-->
2. Five stays outside the prefix. One belongs inside, so exchange it with 5. <!--3d bars 5 *1 4 *3-->
3. Four also exceeds 3. Swap the pivot with the first value outside the prefix. <!--3d bars +1 5 4 *3-->
4. The pivot is fixed. Partition the right pair using 5. <!--3d bars 1 +3 *4 *5-->
5. Each remaining part has at most one value. Concatenating them gives sorted order. <!--3d bars +1 +3 +4 +5-->

## Second example

### A poor pivot

6. On an ascending array the final value is also the maximum. Test the resulting split. <!--3d bars 1 2 3 *4-->
7. Every other value is smaller, so the pivot is fixed but the active problem shrinks by just one. <!--3d bars *1 *2 *3 +4-->
8. Another last-element pivot again leaves an empty right side. Two values still need partitioning. <!--3d bars 1 2 *3 +4-->
9. A sequence of one-sided splits creates quadratic work. A balanced pivot would shorten both recursive branches. <!--3d bars +1 +2 +3 +4-->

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

Use the last element of [4, 2, 6, 3] as pivot. Identify the two groups and the final pivot index.
