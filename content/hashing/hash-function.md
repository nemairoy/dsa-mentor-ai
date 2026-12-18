# Hashing — Hash Function

## Key idea

A hash function maps a key to a bucket. It need not give every key a unique location.

## Worked example

1. Use five buckets numbered zero through four. <!--3d row 0 1 2 3 4-->
2. For key 12, the remainder after division by 5 is 2. <!--3d row 0 1 *2 3 4-->
3. Key 17 also lands in bucket 2. Store the original keys to distinguish them. <!--3d row 0 1 +2 3 4-->

## Python example

```python
print(12 % 5, 17 % 5)  # 2 2
```

## Cost

O(1) time for a fixed-width integer key.

## Practice

- Repeat the Hash Function example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
