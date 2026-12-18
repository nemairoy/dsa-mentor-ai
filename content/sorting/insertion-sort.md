# Sorting — Insertion Sort

## Key idea

Insertion sort grows a sorted prefix by shifting larger values right to make room for each key.

## Worked example

1. Insert 2 before the larger 4. <!--3d bars +4 *2 7 3-->
2. Seven is already larger than 4, so leave it in place. <!--3d bars +2 +4 *7 3-->
3. Save 3. Shift 7 and 4 right because both exceed the key. <!--3d bars +2 +4 +7 *3-->
4. Insert 3 after 2. All four positions are ordered. <!--3d bars +2 +3 +4 +7-->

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

- Repeat the Insertion Sort example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
