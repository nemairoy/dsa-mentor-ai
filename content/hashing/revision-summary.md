# Hashing — Revision Summary

## Key idea

Reconstruct the example from memory. Compare your final answer with the last step.

A hash table combines bucket selection with a key equality check.

## Worked example

1. Insert key 6 in bucket 1 using modulo 5. <!--3d row · *6 · · ·-->
2. Insert 8 in bucket 3. <!--3d row · 6 · *8 ·-->
3. Looking up 6 goes directly to bucket 1, where the key matches. <!--3d row · +6 · 8 ·-->

## Cost

O(1) expected lookup and O(n) worst case.

## Review the chapter

- A hash function maps a key to a bucket. It need not give every key a unique location.
- A hash table combines bucket selection with a key equality check.
- A collision occurs when different keys choose the same initial bucket.
- Separate chaining keeps colliding entries in a list attached to one bucket.
- Open addressing keeps keys in the table itself and follows a repeatable probe sequence.
- A frequency map records how many times each key has appeared.
- A set represents membership. Checking before insertion detects the first repeated item.

## Practice

- Repeat the Hash Table example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
