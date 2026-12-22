# Arrays — Deletion

## Key idea

Deleting an array element leaves a gap that the following elements must fill.

## Reasoning

Closing a gap moves later items left. Start at the removed index so each copy reads a value before its position is reused. The new logical length keeps the stale tail outside the valid range.

## Worked example

1. Remove 4 at index 1. <!--3d row 2 *4 6 9-->
2. Copy 6 left over 4. The next gap is at index 2. <!--3d row 2 *6 ~6 9-->
3. Copy the last value left and decrease the logical length. <!--3d row 2 +6 *9 ~9-->
4. Only the first three slots now belong to the array. <!--3d row 2 +6 +9 ~·-->

## Second example

### Delete the tail

5. Delete 9 while preserving order. There are no later items to move. <!--3d row 4 7 *9-->
6. Clear the final slot if needed and decrease the logical size. The allocated capacity can stay unchanged. <!--3d row 4 7 ~·-->
7. The old middle item is now last. Removing a known tail takes constant time. <!--3d row +4 +7 ~·-->

## Python example

```python
items = [2, 4, 6, 9]
del items[1]
print(items)  # [2, 6, 9]
```

## Cost

O(n) worst-case time and O(1) extra space.

## Practice

Delete index 0 from [8, 5, 1] and count how many existing entries move.
