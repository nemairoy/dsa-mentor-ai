# Hashing — Hash Table

## Key idea

A hash table combines bucket selection with a key equality check.

## Worked example

1. Insert key 6 in bucket 1 using modulo 5. <!--3d row · *6 · · ·-->
2. Insert 8 in bucket 3. <!--3d row · 6 · *8 ·-->
3. Looking up 6 goes directly to bucket 1, where the key matches. <!--3d row · +6 · 8 ·-->

## Cost

O(1) expected lookup and O(n) worst case.

## Practice

- Repeat the Hash Table example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
