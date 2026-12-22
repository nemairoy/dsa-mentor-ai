# Sorting — Insertion Sort

## Key idea

Insertion sort grows a sorted prefix by shifting larger values right to make room for each key.

## Reasoning

Save the next key, then move larger prefix values one position right. Stop after the last smaller or equal key. This inserts the saved value without reversing the order of equal keys.

## Worked example

1. Insert 2 before the larger 4. <!--3d bars +4 *2 7 3-->
2. Seven is already larger than 4, so leave it in place. <!--3d bars +2 +4 *7 3-->
3. Save 3. Shift 7 and 4 right because both exceed the key. <!--3d bars +2 +4 +7 *3-->
4. Insert 3 after 2. All four positions are ordered. <!--3d bars +2 +3 +4 +7-->

## Second example

### Insert at the beginning

5. The prefix 3, 6 is sorted. Keep 1 safe while finding its insertion position. <!--3d bars +3 +6 *1-->
6. Shift 6 to the right. The saved key is shown in the space it could fill. <!--3d bars 3 *1 *6-->
7. Shift 3 as well. Stop at the boundary before reading a negative index. <!--3d bars *1 *3 +6-->
8. Both earlier values moved once. The extended prefix is sorted. <!--3d bars +1 +3 +6-->

## Python example

```python
a = [4, 2, 7, 3]
for i in range(1, len(a)):
    key, j = a[i], i
    while j and a[j - 1] > key:
        a[j] = a[j - 1]
        j -= 1
    a[j] = key
print(a)  # [2, 3, 4, 7]
```

## Cost

O(n²) worst-case time and O(1) extra space.

## Practice

Insert the second 4 into the sorted prefix [1, 4, 6]. Label the two copies to check stability.
