# Hashing — Chaining

## Key idea

Separate chaining keeps colliding entries in a list attached to one bucket.

## Worked example

1. Bucket 2 contains key 7. <!--3d chain *2 7-->
2. Key 12 shares the bucket. Insert it at the front of the chain. <!--3d chain 2 *12 7-->
3. Searching for 7 compares against 12 first, then succeeds at the next node. <!--3d chain 2 ~12 +7-->

## Cost

O(1 + α) expected search time at load factor α.

## Practice

- Repeat the Chaining example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
