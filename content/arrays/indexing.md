# Arrays — Indexing

## Key idea

A zero-based index counts the number of slots before a value.

## Reasoning

Index i counts the slots between the start of the array and the requested item. Index zero needs no offset. The length counts all slots, so it is exactly one greater than the last valid nonnegative index.

## Worked example

1. Index 0 holds 8, the first value. <!--3d row *8 3 6 2-->
2. Offset 2 lands on 6, the third value. <!--3d row 8 3 *6 2-->
3. The last legal index is length minus one, here 3. Index 4 would be outside the array. <!--3d row 8 3 6 +2-->

## Second example

### Check the boundary

4. Three slots begin at index 0. The first value has no earlier slot. <!--3d row *6 4 9-->
5. Subtract one from the length to obtain the last valid index. <!--3d row 6 4 *9-->
6. Index 3 would read beyond the last slot. Check the upper bound before indexing. <!--3d row +6 +4 +9-->

## Python example

```python
items = [8, 3, 6, 2]
print(items[2], items[-1])  # 6 2
```

## Cost

O(1) access.

## Practice

For a one-element list, test nonnegative indices 0 and 1. Which read must the guard reject?
