# Sorting — Selection Sort

## Key idea

Selection sort finds the minimum of the unsorted suffix and swaps it into the next open position.

## Reasoning

At position i, the prefix already contains the i smallest values in sorted order. Scan the remaining suffix to locate its minimum and place it at i. The number of comparisons is independent of the initial arrangement.

## Worked example

1. Treat 4 as the first candidate. <!--3d bars *4 2 7 3-->
2. Scan the rest. Two is smaller than 4, 7 and 3. <!--3d bars 4 *2 7 3-->
3. Swap 2 into position zero. The next minimum is 3. <!--3d bars +2 *4 7 *3-->
4. Swap 3 with 4. The last pair is reversed. <!--3d bars +2 +3 *7 *4-->
5. Swap 7 and 4 to complete the sorted prefix. <!--3d bars +2 +3 +4 +7-->

## Second example

### Minimum already placed

6. The first value is smaller than 5. Continue the scan because a later entry might be smaller still. <!--3d bars *1 *5 2-->
7. Two also exceeds 1. The full scan was necessary, but swapping the first item with itself is unnecessary. <!--3d bars *1 5 *2-->
8. Only the last pair remains. Move 2 in front of 5. <!--3d bars +1 *5 *2-->
9. Even a correctly placed minimum costs a scan. Selection sort does quadratic comparison work regardless of initial order. <!--3d bars +1 +2 +5-->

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

Compare the swap counts for [1, 2, 3] and [3, 2, 1]. Also count comparisons.
