# Searching — Upper Bound

## Key idea

Upper bound finds the first value strictly greater than a target. Equality moves the left boundary forward.

## Worked example

1. Search for the first value above 3. The middle 3 is equal, so discard through index 2. <!--3d row 1 3 *3 5 8-->
2. In [3, 5) the midpoint holds 8. Keep 4 as a possible boundary. <!--3d row ~1 ~3 ~3 5 *8-->
3. Index 3 holds 5. It also qualifies, so move the right boundary to 3. <!--3d row ~1 ~3 ~3 *5 ~8-->
4. The first value greater than 3 is 5 at index 3. <!--3d row ~1 ~3 ~3 +5 ~8-->

## Python example

```python
def upper_bound(items, target):
    """First index whose value is strictly greater than target."""
    left, right = 0, len(items)

    while left < right:
        middle = left + (right - left) // 2
        if items[middle] <= target:
            left = middle + 1
        else:
            right = middle

    return left
print(upper_bound([1, 3, 3, 5, 8], 3))  # 3
```

## Cost

O(log n) time and O(1) extra space.

## Practice

- Repeat the Upper Bound example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
