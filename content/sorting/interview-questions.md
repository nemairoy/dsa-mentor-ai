# Sorting — Interview Questions

## Key idea

Explain your choice aloud. What condition makes each move safe, and when would it fail?

Least-significant-digit radix sort groups by each digit using stable passes.

## Worked example

1. Inspect the units digits 1, 3, 2 and 3. <!--3d row *21 *13 *12 *23-->
2. Order by units. The tie between 13 and 23 keeps their input order. <!--3d row +21 +12 *13 *23-->
3. Order by tens, keeping each group stable. The earlier units ordering breaks ties. <!--3d row +12 +13 +21 +23-->

## Python example

```python
a = [21, 13, 12, 23]
place = 1
while max(a) >= place:
    buckets = [[] for _ in range(10)]
    for x in a:
        buckets[x // place % 10].append(x)
    a = [x for bucket in buckets for x in bucket]
    place *= 10
print(a)  # [12, 13, 21, 23]
```

## Cost

O(d(n + b)) time and O(n + b) space for d digits in base b.

## Interview prompts

- What would you check before applying Radix Sort?
- What changes if the input doubles?
- Which assumption would you test first?

## Practice

- Repeat the Radix Sort example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
