# Hash tables & sets — Collision Handling

## Key idea

A collision occurs when different keys choose the same initial bucket.

## Reasoning

Linear probing checks consecutive slots from the home bucket, wrapping at the end. Insertion and lookup must follow the same sequence. A deleted slot needs a marker so a search can continue to keys displaced beyond it.

## Worked example

1. Place 7 in slot 2 of a five-slot table. <!--3d row · · *7 · ·-->
2. Key 12 also hashes to 2. Linear probing checks the next slot. <!--3d row · · *7 *· ·-->
3. Store 12 at index 3. Both keys remain discoverable by the same probe sequence. <!--3d row · · +7 +12 ·-->

## Second example

### Wrap a probe

4. A five-slot table stores key 9 in the final slot. <!--3d row · · · · *9-->
5. Key 14 has the same home slot. Adding one modulo five returns to slot 0. <!--3d row *· · · · +9-->
6. To retrieve 14, compare the key at 4 before wrapping. An occupied slot alone cannot establish a match. <!--3d row +14 · · · +9-->

## Cost

O(1) expected insertion at low load and O(n) worst case.

## Practice

In a table of size five, insert 4, 9 and 14. Which probes find 14 after 9 is deleted?
