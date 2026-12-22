# Sorting — Bubble Sort

## Key idea

Bubble Sort is a sorting algorithm that repeatedly compares two neighboring values. If the left value is greater than the right value, the two values are swapped. This small local rule is repeated from left to right.

Think of lining students up by height. You are only allowed to compare two students standing next to each other. If the taller student is standing before the shorter student, they swap positions. After enough neighbor swaps, the tallest student reaches the far right. Bubble Sort does the same thing with numbers.

The important idea is the sorted boundary. After the first full pass, the largest value is fixed at the end. After the second pass, the two largest values are fixed at the end. The algorithm keeps shrinking the unsorted part until the whole list is sorted.

## Reasoning

During a pass, the larger neighbor moves toward the right. The end of that pass fixes the greatest active value, so later passes can stop one slot earlier. A pass with no exchanges certifies the remaining order.

## Worked example

1. Start the first pass. Five exceeds one, so swap the neighbors. <!--3d bars *5 *1 4 2-->
2. Five has moved right. Compare it with 4 and swap again. <!--3d bars 1 *5 *4 2-->
3. Five exceeds 2. Swap once more to finish this pass. <!--3d bars 1 4 *5 *2-->
4. Five is fixed. Begin the next pass with 1 and 4, already in order. <!--3d bars *1 *4 2 +5-->
5. Four exceeds 2. Exchange them to finish the second pass. <!--3d bars 1 *4 *2 +5-->
6. Compare 1 and 2 on the last pass. They need no swap. <!--3d bars *1 *2 +4 +5-->
7. The pass made no swaps. Every neighboring pair is ordered. <!--3d bars +1 +2 +4 +5-->

## Second example

### An ordered input

8. Begin with an already sorted array. Keep the first two values where they are. <!--3d bars *1 *2 3 4-->
9. The second comparison also needs no exchange. One neighbor pair remains. <!--3d bars 1 *2 *3 4-->
10. Only a complete pass establishes that every adjacent pair is in order. <!--3d bars 1 2 *3 *4-->
11. The flag remains false. Skip every later pass and finish in linear time. <!--3d bars +1 +2 +3 +4-->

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

## Explanation
The outer loop controls the unsorted boundary. At the beginning, the boundary is the last index. After each pass, one more value on the right is known to be correct, so the boundary moves left.

The inner loop does the real work. It compares `values[i]` and `values[i + 1]`. These are adjacent values. If they are in the wrong order, they are swapped. This pushes the larger value one step toward the right.

The `swapped` flag is an optimization. If one full pass makes no swap, the list was already sorted, so there is no reason to continue.

## Complexity
- Best time: `O(n)` when the list is already sorted and the no-swap optimization stops after one pass.
- Average time: `O(n^2)` because many neighboring pairs may need to be checked again and again.
- Worst time: `O(n^2)` when the list is reversed.
- Space: `O(n)` for the copy shown here. Sorting the original list instead takes `O(1)` auxiliary space.

## Common mistakes
- Comparing non-adjacent values instead of neighboring values.
- Forgetting that the sorted region grows from the right side.
- Running the inner loop into the already sorted region.
- Swapping when `left <= right`, which breaks ascending order.
- Saying Bubble Sort is efficient for large data. It is mainly useful for learning.

## Practice
- Dry-run `[4, 1, 3, 2]` and write the array after every comparison.
- Implement Bubble Sort with the `swapped` optimization.
- Change the condition to sort in descending order.
- Explain why the last value is fixed after the first pass.
- Sort [3, 2, 1, 4] with early stopping. Record the last index compared in each pass.
