# Arrays — Insertion

## Key idea

Insert by moving the suffix right, starting at the far end to protect unread values.

## Worked example

1. Insert 4 at index 1. The last slot is free. <!--3d row 2 *6 9 ·-->
2. Copy 9 one place to its right first. <!--3d row 2 6 ~9 *9-->
3. Move 6 into index 2. Its old slot is now safe to overwrite. <!--3d row 2 ~6 *6 +9-->
4. Write 4 at index 1. The order of the other elements is unchanged. <!--3d row 2 +4 +6 +9-->

## Python example

```python
items = [2, 6, 9]
items.insert(1, 4)
print(items)  # [2, 4, 6, 9]
```

## Cost

O(n) worst-case time and O(1) extra space with spare capacity.

## Practice

- Repeat the Insertion example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
