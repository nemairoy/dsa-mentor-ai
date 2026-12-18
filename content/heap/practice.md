# Heap — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

A max-heap repeatedly transfers its largest value into a growing sorted suffix.

## Worked example

1. Move the maximum 8 to the last slot. <!--3d bars *8 4 6 1-->
2. Promote 6 above 1, then extract 6 to the next slot. <!--3d bars *1 4 *6 +8-->
3. Repair the last two values into the heap [4, 1]. <!--3d bars *1 *4 +6 +8-->
4. Move 4 to the end of the remaining heap. The output is ascending. <!--3d bars +1 +4 +6 +8-->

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
a = [8, 4, 6, 1]
for i in reversed(range(len(a) // 2)):
    sift(a, i, len(a))
for end in range(len(a) - 1, 0, -1):
    a[0], a[end] = a[end], a[0]
    sift(a, 0, end)
print(a)  # [1, 4, 6, 8]
```

## Cost

O(n log n) time and O(1) iterative auxiliary space.

## Practice

- Repeat the Heap Sort example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
