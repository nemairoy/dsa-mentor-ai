# Arrays — Indexing

## Key idea

A zero-based index counts the number of slots before a value.

## Worked example

1. Index 0 holds 8, the first value. <!--3d row *8 3 6 2-->
2. Offset 2 lands on 6, the third value. <!--3d row 8 3 *6 2-->
3. The last legal index is length minus one, here 3. Index 4 would be outside the array. <!--3d row 8 3 6 +2-->

## Python example

```python
items = [8, 3, 6, 2]
print(items[2], items[-1])  # 6 2
```

## Cost

O(1) access.

## Practice

- Repeat the Indexing example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
