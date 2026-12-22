# Hash tables & sets — Frequency Map

## Key idea

A frequency map records how many times each key has appeared.

## Reasoning

A frequency map groups repeated values by key. Reading a value adds one to exactly one counter. The sum of the counters must equal the number of processed items, which gives a quick check for lost updates.

## Worked example

1. Record one occurrence of 4. <!--3d row *4 2 4 7-->
2. Add a new counter for 2. <!--3d row +4 *2 4 7-->
3. Increment the existing counter for 4 to two. <!--3d row +4 +2 *4 7-->
4. The final counts are two for 4 and one each for 2 and 7. <!--3d row +4 +2 +4 +7-->

## Second example

### Decrement a count

5. Start with two copies of 5 and one copy of 8. Remove one 5. <!--3d row *5 *5 8-->
6. One occurrence remains, so deleting the key now would lose information. <!--3d row ~5 +5 8-->
7. After removing the second copy, erase the zero counter if the map should contain only present values. <!--3d row ~5 ~5 +8-->

## Python example

```python
counts = {}
for value in [4, 2, 4, 7]:
    counts[value] = counts.get(value, 0) + 1
print(counts)  # {4: 2, 2: 1, 7: 1}
```

## Cost

O(n) expected time and O(k) space for k distinct keys.

## Practice

Build the counts for [2, 8, 2, 8, 2] and verify their sum.
