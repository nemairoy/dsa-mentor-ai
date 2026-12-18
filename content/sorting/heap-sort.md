# Sorting — Heap Sort

## Key idea

Heap sort places the root of a max-heap at the end, then repairs the shortened heap.

## Worked example

1. Start with a max-heap. The root 9 is the largest element. <!--3d bars *9 5 7 2-->
2. Exchange 9 with 2 and exclude the sorted tail. Seven is the larger child. <!--3d bars *2 5 *7 +9-->
3. Swap 2 with 7 to restore the heap. <!--3d bars *7 5 2 +9-->
4. Move 7 to its final slot. Promote 5 over 2. <!--3d bars *2 *5 +7 +9-->
5. Exchange the final pair. The entire array is sorted. <!--3d bars +2 +5 +7 +9-->

## Python example

```python
def sift(a, i, end):
    while 2 * i + 1 < end:
        child = 2 * i + 1
        if child + 1 < end and a[child + 1] > a[child]:
            child += 1
        if a[i] >= a[child]:
            break
        a[i], a[child] = a[child], a[i]
        i = child
a = [9, 5, 7, 2]
for i in reversed(range(len(a) // 2)):
    sift(a, i, len(a))
for end in range(len(a) - 1, 0, -1):
    a[0], a[end] = a[end], a[0]
    sift(a, 0, end)
print(a)  # [2, 5, 7, 9]
```

## Cost

O(n log n) time and O(1) auxiliary space with iterative sift-down.

## Practice

- Repeat the Heap Sort example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
