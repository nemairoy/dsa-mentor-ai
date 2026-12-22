# Arrays — Insertion

## Key idea

Insert by moving the suffix right, starting at the far end to protect unread values.

## Reasoning

When opening a gap, copy from the rightmost occupied slot toward the insertion point. Each destination has already been freed. Copying in the other direction can duplicate a value and lose its neighbor.

## Worked example

1. Insert 4 at index 1. The last slot is free. <!--3d row 2 *6 9 ·-->
2. Copy 9 one place to its right first. <!--3d row 2 6 ~9 *9-->
3. Move 6 into index 2. Its old slot is now safe to overwrite. <!--3d row 2 ~6 *6 +9-->
4. Write 4 at index 1. The order of the other elements is unchanged. <!--3d row 2 +4 +6 +9-->

## Second example

### Insert at the front

5. The array has one spare slot. Moving 4 first would overwrite 7. <!--3d row *4 7 ·-->
6. Move 7 to the end. The middle slot is now free to receive 4. <!--3d row 4 *· +7-->
7. Shift 4 right by one position. Both original values are safe. <!--3d row *· +4 +7-->
8. Write 2 at the front. This position requires moving every existing value. <!--3d row +2 +4 +7-->

## Python example

```python
items = [2, 6, 9]
items.insert(1, 4)
print(items)  # [2, 4, 6, 9]
```

## Cost

O(n) worst-case time and O(1) extra space with spare capacity.

## Practice

Insert 6 at index 1 in [3, 8, 9]. Write the two moves in the required order.
