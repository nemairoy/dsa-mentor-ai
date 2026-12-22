# Searching — Upper Bound

## Key idea

Upper bound finds the first value strictly greater than a target. Equality moves the left boundary forward.

## Reasoning

An upper bound places equal values on the left of the boundary. Advancing past equality skips every duplicate. Subtracting the lower bound from the upper bound counts copies of the target.

## Worked example

1. Search for the first value above 3. The middle 3 is equal, so discard through index 2. <!--3d row 1 3 *3 5 8-->
2. In [3, 5) the midpoint holds 8. Keep 4 as a possible boundary. <!--3d row ~1 ~3 ~3 5 *8-->
3. Index 3 holds 5. It also qualifies, so move the right boundary to 3. <!--3d row ~1 ~3 ~3 *5 ~8-->
4. The first value greater than 3 is 5 at index 3. <!--3d row ~1 ~3 ~3 +5 ~8-->

## Second example

### Beyond the last key

5. The middle value equals the target. A strict upper bound must lie farther right. <!--3d row 1 *5 5-->
6. The final 5 also fails the strict comparison. Advance the lower boundary past the array. <!--3d row ~1 ~5 *5-->
7. No larger item exists. This boundary is a valid insertion point but cannot be read as an array index. <!--3d row ~1 ~5 ~5-->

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

Use both boundaries to count the copies of 3 in [1, 3, 3, 3, 4].
