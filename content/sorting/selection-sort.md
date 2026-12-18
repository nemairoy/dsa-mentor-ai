# Sorting — Selection Sort

## Key idea

Selection sort finds the minimum of the unsorted suffix and swaps it into the next open position.

## Worked example

1. Treat 4 as the first candidate. <!--3d bars *4 2 7 3-->
2. Scan the rest. Two is smaller than 4, 7 and 3. <!--3d bars 4 *2 7 3-->
3. Swap 2 into position zero. The next minimum is 3. <!--3d bars +2 *4 7 *3-->
4. Swap 3 with 4. The last pair is reversed. <!--3d bars +2 +3 *7 *4-->
5. Swap 7 and 4 to complete the sorted prefix. <!--3d bars +2 +3 +4 +7-->

## Python example

```python
a = [4, 2, 7, 3]
for i in range(len(a) - 1):
    smallest = min(range(i, len(a)), key=a.__getitem__)
    a[i], a[smallest] = a[smallest], a[i]
print(a)  # [2, 3, 4, 7]
```

## Cost

O(n²) time and O(1) extra space.

## Practice

- Repeat the Selection Sort example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
