# Searching — Introduction

## Key idea

Trace the first move and identify the rule behind it.

Linear search checks positions in order, so the first match is also the smallest matching index.

## Worked example

1. Look for 9. Compare it with 7 at index zero. <!--3d row *7 3 9 5-->
2. Three differs from 9. Only the checked positions can be excluded. <!--3d row ~7 *3 9 5-->
3. Return 2 when 9 matches. If the scan exhausted the array, the result would be −1. <!--3d row ~7 ~3 +9 5-->

## Python example

```python
def linear_search(items, target):
    for index, value in enumerate(items):
        if value == target:
            return index
    return -1
print(linear_search([7, 3, 9, 5], 9))  # 2
```

## Cost

O(n) time and O(1) extra space.

## What comes next

- Binary Search — Binary search halves a sorted candidate interval. Every discarded value is provably too small or too large.
- Lower Bound — Lower bound finds the first value greater than or equal to a target in a sorted array.
- Upper Bound — Upper bound finds the first value strictly greater than a target. Equality moves the left boundary forward.
- Search In Rotated Array — In a rotated sorted array with distinct values, at least one half of the current interval is sorted.
- Binary Search On Answer — When feasibility changes only once from false to true, binary search can find the smallest feasible answer.

## Practice

- Repeat the Linear Search example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
