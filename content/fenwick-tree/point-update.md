# Fenwick Tree — Point Update

## Key idea

A point increment propagates by repeatedly adding the lowest set bit to the one-based index.

## Worked example

1. Increase cell 3 by 2, changing 5 to 7. <!--3d row1 2 3 *5 11-->
2. Add lowbit(3) = 1 to reach the next covering cell, 4. <!--3d row1 2 3 +7 *11-->
3. Increase its sum to 13. The next cell is 8, outside the tree. <!--3d row1 2 3 +7 +13-->

## Python example

```python
bit = [0, 2, 3, 5, 11]
i = 3
while i < len(bit):
    bit[i] += 2
    i += i & -i
print(bit[1:])  # [2, 3, 7, 13]
```

## Cost

O(log n) time.

## Practice

- Repeat the Point Update example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
