# Hashing — Collision Handling

## Key idea

A collision occurs when different keys choose the same initial bucket.

## Worked example

1. Place 7 in slot 2 of a five-slot table. <!--3d row · · *7 · ·-->
2. Key 12 also hashes to 2. Linear probing checks the next slot. <!--3d row · · *7 *· ·-->
3. Store 12 at index 3. Both keys remain discoverable by the same probe sequence. <!--3d row · · +7 +12 ·-->

## Cost

O(1) expected insertion at low load and O(n) worst case.

## Practice

- Repeat the Collision Handling example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
