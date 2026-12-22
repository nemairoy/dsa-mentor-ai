# Searching — Lower Bound

## Key idea

Lower bound finds the first value greater than or equal to a target in a sorted array.

## Reasoning

A lower bound separates values smaller than the target from values at least as large. Equality moves the right boundary to the midpoint, keeping that index eligible while checking whether an earlier one also qualifies.

## Worked example

1. Find the first value at least 3 in the half-open interval [0, 5). Index 2 qualifies. <!--3d row 1 3 *3 5 8-->
2. Keep index 2 as a possible boundary and search [0, 2). Index 1 also qualifies. <!--3d row 1 *3 3 ~5 ~8-->
3. Search [0, 1). One is too small, so move left to 1. <!--3d row *1 3 ~3 ~5 ~8-->
4. Both boundaries meet at 1. This is the first 3. <!--3d row ~1 +3 ~3 ~5 ~8-->

## Second example

### Insert a missing key

5. Five qualifies. Keep index 1 as the candidate and check whether an earlier value also qualifies. <!--3d row 2 *5 8-->
6. Two falls below the target. Move the lower boundary up to meet the upper one. <!--3d row *2 5 ~8-->
7. Index 1 is a valid lower bound even though 4 is absent. Inserting before 5 keeps the sequence ordered. <!--3d row ~2 +5 ~8-->

## Python example

```python
def lower_bound(items, target):
    """First index whose value is greater than or equal to target."""
    left, right = 0, len(items)

    while left < right:
        middle = left + (right - left) // 2
        if items[middle] < target:
            left = middle + 1
        else:
            right = middle

    return left
print(lower_bound([1, 3, 3, 5, 8], 3))  # 1
```

## Cost

O(log n) time and O(1) extra space.

## Practice

Find the lower bound of 2 in [2, 2, 2, 6]. Explain why an exact-match search might stop later.
