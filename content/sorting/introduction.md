# Sorting — Introduction

## Key idea

Trace the first move and identify the rule behind it.

Bubble sort swaps adjacent inversions. Each pass fixes the largest remaining value at the right boundary.

## Worked example

1. Start the first pass. Five exceeds one, so swap the neighbors. <!--3d bars *5 *1 4 2-->
2. Five has moved right. Compare it with 4 and swap again. <!--3d bars 1 *5 *4 2-->
3. Five exceeds 2. Swap once more to finish this pass. <!--3d bars 1 4 *5 *2-->
4. Five is fixed. Begin the next pass with 1 and 4, already in order. <!--3d bars *1 *4 2 +5-->
5. Four exceeds 2. Exchange them to finish the second pass. <!--3d bars 1 *4 *2 +5-->
6. Compare 1 and 2 on the last pass. They need no swap. <!--3d bars *1 *2 +4 +5-->
7. The pass made no swaps. Every neighboring pair is ordered. <!--3d bars +1 +2 +4 +5-->

## Python example

```python
def bubble_sort(items):
    values = list(items)
    n = len(values)

    for end in range(n - 1, 0, -1):
        swapped = False

        for i in range(end):
            if values[i] > values[i + 1]:
                values[i], values[i + 1] = values[i + 1], values[i]
                swapped = True

        if not swapped:
            break

    return values
print(bubble_sort([5, 1, 4, 2]))  # [1, 2, 4, 5]
```

## Cost

O(n²) worst case, O(n) best case with early exit and O(n) space for a copy.

## What comes next

- Selection Sort — Selection sort finds the minimum of the unsorted suffix and swaps it into the next open position.
- Insertion Sort — Insertion sort grows a sorted prefix by shifting larger values right to make room for each key.
- Merge Sort — Merge sort splits the input into halves and merges sorted runs by choosing the smaller front element.
- Quick Sort — Quicksort partitions around a pivot before sorting the two resulting sides.
- Heap Sort — Heap sort places the root of a max-heap at the end, then repairs the shortened heap.
- Counting Sort — Counting sort tallies occurrences of small integer keys, then emits each key according to its frequency.
- Radix Sort — Least-significant-digit radix sort groups by each digit using stable passes.
- Stability And In Place — Stability preserves the order of equal keys. In-place describes memory usage, a separate property.

## Practice

- Repeat the Bubble Sort example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
