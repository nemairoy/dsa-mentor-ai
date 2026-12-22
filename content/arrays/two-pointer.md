# Arrays — Two pointers

## Key idea

In a sorted array, the two end values tell us which pointer can safely move.

## Reasoning

Sorted order gives each endpoint an extreme partner. If the sum is too small, no smaller partner can rescue the left value. If the sum is too large, even the smallest available partner fails for the right value.

## Worked example

1. Find a pair summing to 11. The endpoints sum to 13. <!--3d row *1 3 5 8 *12-->
2. Even the smallest partner was too large for 12. Drop 12. Now 1 + 8 = 9. <!--3d row *1 3 5 *8 ~12-->
3. Drop 1 because its largest remaining partner falls short. Three and eight reach 11. <!--3d row ~1 +3 5 +8 ~12-->

## Second example

### Pair two equal values

4. Even the smallest partner makes 9 too large. Drop the right endpoint. <!--3d row *2 4 4 *9-->
5. Two cannot reach the target with any remaining partner. Move the left pointer. <!--3d row *2 4 *4 ~9-->
6. The values match each other, yet they come from different positions. The pair is valid. <!--3d row ~2 +4 +4 ~9-->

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

Trace the search for a sum of 10 in [1, 3, 4, 7, 11]. Justify each discarded endpoint.
