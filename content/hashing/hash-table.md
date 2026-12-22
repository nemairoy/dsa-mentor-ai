# Hash tables & sets — Hash Table

## Key idea

A hash table combines bucket selection with a key equality check.

## Reasoning

Store each key with its value. A lookup first narrows the candidates using the hash and then compares actual keys. Updating a matching entry changes its value while inserting a new key increases the count.

## Worked example

1. Insert key 6 in bucket 1 using modulo 5. <!--3d row · *6 · · ·-->
2. Insert 8 in bucket 3. <!--3d row · 6 · *8 ·-->
3. Looking up 6 goes directly to bucket 1, where the key matches. <!--3d row · +6 · 8 ·-->

## Second example

### Update an existing key

4. Suppose key 6 stores a score of 10. We need to replace it with 14. <!--3d row · *6 · 8 ·-->
5. The bucket holds the same full key. An update can reuse this entry. <!--3d row · +6 · ~8 ·-->
6. The score changes without allocating a third key. The key in slot 3 remains untouched. <!--3d row · +6 · +8 ·-->

## Cost

O(1) expected lookup and O(n) worst case.

## Practice

Insert (6, 10) and (8, 12), then update 6 to 15. How many entries should remain?
