# Hash tables & sets — Chaining

## Key idea

Separate chaining keeps colliding entries in a list attached to one bucket.

## Reasoning

With chaining, every bucket holds a collection of entries. Search visits only the selected chain. A short chain gives few comparisons, but concentrating all keys into one bucket makes a miss as expensive as a full scan.

## Worked example

1. Bucket 2 contains key 7. <!--3d chain *2 7-->
2. Key 12 shares the bucket. Insert it at the front of the chain. <!--3d chain 2 *12 7-->
3. Searching for 7 compares against 12 first, then succeeds at the next node. <!--3d chain 2 ~12 +7-->

## Second example

### An unsuccessful lookup

4. Search for 16 in bucket 1. Its chain holds two different keys. <!--3d chain *1 11 6-->
5. Sharing a bucket is only a hint. Compare the first key and follow its link on failure. <!--3d chain 1 *11 6-->
6. No entry matches. An unsuccessful search examines every node in this bucket. <!--3d chain 1 ~11 *6-->

## Cost

O(1 + α) expected search time at load factor α.

## Practice

Given a chain 16 → 11 → 6, count key checks for a hit on 6 and a miss on 21.
