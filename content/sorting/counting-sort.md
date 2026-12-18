# Sorting — Counting Sort

## Key idea

Counting sort tallies occurrences of small integer keys, then emits each key according to its frequency.

## Worked example

1. Count the keys 0, 1 and 2 in [2, 0, 2, 1]. <!--3d row *2 *0 *2 *1-->
2. Counter indices represent keys. There is one zero, one one and two twos. <!--3d row *1 *1 *2-->
3. Emit one 0 and one 1, followed by two copies of 2. <!--3d row +0 +1 *2 *2-->

## Python example

```python
a = [2, 0, 2, 1]
counts = [0] * (max(a) + 1)
for x in a:
    counts[x] += 1
print([x for x, count in enumerate(counts) for _ in range(count)])  # [0, 1, 2, 2]
```

## Cost

O(n + k) time and O(k) counter space for k possible keys.

## Practice

- Repeat the Counting Sort example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
