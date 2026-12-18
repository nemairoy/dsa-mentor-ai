# Arrays — Search

## Key idea

An unsorted array offers no safe way to skip an unchecked position.

## Worked example

1. Search for 9. The first value is 6. <!--3d row *6 2 9 2-->
2. Two also differs from 9, so move right. <!--3d row ~6 *2 9 2-->
3. Return index 2 immediately. The last slot cannot improve the first match. <!--3d row ~6 ~2 +9 2-->

## Python example

```python
def first_index(items, target):
    for i, value in enumerate(items):
        if value == target:
            return i
    return -1
print(first_index([6, 2, 9, 2], 9))  # 2
```

## Cost

O(n) time and O(1) extra space.

## Practice

- Repeat the Search example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
