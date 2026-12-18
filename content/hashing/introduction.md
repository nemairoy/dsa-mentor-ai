# Hashing — Introduction

## Key idea

Trace the first move and identify the rule behind it.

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

## What comes next

- Hash Table — A hash table combines bucket selection with a key equality check.
- Collision Handling — A collision occurs when different keys choose the same initial bucket.
- Chaining — Separate chaining keeps colliding entries in a list attached to one bucket.
- Open Addressing — Open addressing keeps keys in the table itself and follows a repeatable probe sequence.
- Frequency Map — A frequency map records how many times each key has appeared.
- Set Usage — A set represents membership. Checking before insertion detects the first repeated item.

## Practice

- Repeat the Hash Function example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
