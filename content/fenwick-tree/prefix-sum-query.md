# Fenwick Tree — Prefix Sum Query

## Key idea

Read a one-based Fenwick prefix by repeatedly subtracting the lowest set bit.

## Worked example

1. Find the sum through cell 6. Add its stored sum 6 for positions 5 and 6. <!--3d row1 2 3 5 11 4 *6-->
2. Subtract lowbit(6) = 2 to reach cell 4. Its interval contributes 11. <!--3d row1 2 3 5 *11 4 +6-->
3. Subtract lowbit(4) = 4 to reach zero. The total is 17. <!--3d row1 2 3 5 +11 4 +6-->

## Python example

```python
bit = [0, 2, 3, 5, 11, 4, 6]
i, total = 6, 0
while i > 0:
    total += bit[i]
    i -= i & -i
print(total)  # 17
```

## Cost

O(log n) time and O(1) extra space.

## Practice

- Repeat the Prefix Sum Query example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
