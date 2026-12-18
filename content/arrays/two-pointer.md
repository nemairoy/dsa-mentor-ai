# Arrays — Two Pointer

## Key idea

In a sorted array, the two end values tell us which pointer can safely move.

## Worked example

1. Find a pair summing to 11. The endpoints sum to 13. <!--3d row *1 3 5 8 *12-->
2. Even the smallest partner was too large for 12. Drop 12. Now 1 + 8 = 9. <!--3d row *1 3 5 *8 ~12-->
3. Drop 1 because its largest remaining partner falls short. Three and eight reach 11. <!--3d row ~1 +3 5 +8 ~12-->

## Python example

```python
def find_pair(items, target):
    left, right = 0, len(items) - 1
    while left < right:
        total = items[left] + items[right]
        if total == target:
            return items[left], items[right]
        if total < target:
            left += 1
        else:
            right -= 1
print(find_pair([1, 3, 5, 8, 12], 11))  # (3, 8)
```

## Cost

O(n) time and O(1) extra space on sorted input.

## Practice

- Repeat the Two Pointer example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
