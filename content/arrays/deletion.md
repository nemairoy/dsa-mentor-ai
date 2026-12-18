# Arrays — Deletion

## Key idea

Deleting an array element leaves a gap that the following elements must fill.

## Worked example

1. Remove 4 at index 1. <!--3d row 2 *4 6 9-->
2. Copy 6 left over 4. The next gap is at index 2. <!--3d row 2 *6 ~6 9-->
3. Copy the last value left and decrease the logical length. <!--3d row 2 +6 *9 ~9-->
4. Only the first three slots now belong to the array. <!--3d row 2 +6 +9 ~·-->

## Python example

```python
items = [2, 4, 6, 9]
del items[1]
print(items)  # [2, 6, 9]
```

## Cost

O(n) worst-case time and O(1) extra space.

## Practice

- Repeat the Deletion example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
