# Sorting — Stability and in-place sorting

## Key idea

Stability preserves the order of equal keys. In-place describes memory usage, a separate property.

## Reasoning

Stability asks whether equal keys keep their input order. In-place sorting asks how much additional storage the implementation needs. You can check the first by labeling tied records and the second by listing temporary buffers.

## Worked example

1. Two records have key 2. Record a starts before b. <!--3d row *2a 1 *2b-->
2. Insert the smaller key 1 before both equal keys by shifting 2a right. <!--3d row 2a *1 2b-->
3. Record a still precedes b. This insertion used one saved key and preserved stability. <!--3d row +1 +2a +2b-->

## Second example

### Break a tie

4. Sort by number alone. The letter records arrival order and must be ignored during comparison. <!--3d row *2a 2b *1-->
5. Selection sort moves 1 to the front. The exchange carries 2a past the other record with key 2. <!--3d row *1 2b *2a-->
6. The numbers are sorted, but the tie order has reversed. This demonstrates why an in-place swap can break stability. <!--3d row +1 *2b *2a-->

## Python example

```python
records = [(2, "a"), (1, "x"), (2, "b")]
records.sort(key=lambda record: record[0])
print(records)  # [(1, 'x'), (2, 'a'), (2, 'b')]
```

## Cost

O(n) extra space for a typical buffered merge, O(1) for in-place insertion.

## Practice

Label the keys in [2a, 2b, 1]. Compare insertion sort with a long-distance selection swap.
