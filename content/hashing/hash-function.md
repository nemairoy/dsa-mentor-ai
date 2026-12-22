# Hash tables & sets — Hash Function

## Key idea

A hash function maps a key to a bucket. It need not give every key a unique location.

## Reasoning

A hash turns a key into a bucket location. Reducing an integer modulo the capacity makes the result fit the table. Many possible keys share a small set of buckets, so every lookup must still establish key equality.

## Worked example

1. Use five buckets numbered zero through four. <!--3d row 0 1 2 3 4-->
2. For key 12, the remainder after division by 5 is 2. <!--3d row 0 1 *2 3 4-->
3. Key 17 also lands in bucket 2. Store the original keys to distinguish them. <!--3d row 0 1 +2 3 4-->

## Second example

### Change the bucket count

4. Key 17 currently belongs in bucket 2. A resize changes the divisor. <!--3d row 0 1 *2 3 4-->
5. With six buckets the same key must now move to bucket 5. <!--3d row 0 1 2 3 4 *5-->
6. Key 12 used to share bucket 2. Recomputing all addresses separates these two keys. <!--3d row +0 1 2 3 4 +5-->

## Python example

```python
print(12 % 5, 17 % 5)  # 2 2
```

## Cost

O(1) time for a fixed-width integer key.

## Practice

Compute the home buckets for 4, 9 and 14 with capacities 5 and 6.
