# Hashing — Open Addressing

## Key idea

Open addressing keeps keys in the table itself and follows a repeatable probe sequence.

## Worked example

1. Key 9 occupies slot 4 in a five-slot table. <!--3d row · · · · *9-->
2. Key 14 collides at 4 and wraps to slot 0. <!--3d row *14 · · · 9-->
3. Key 19 finds both slots occupied, so it advances to slot 1. <!--3d row 14 *19 · · 9-->
4. Deleting 9 leaves a tombstone. Stopping at that marker would hide 14 and 19. <!--3d row +14 +19 · · ~×-->

## Cost

O(n) worst-case probes and O(1) extra space.

## Practice

- Repeat the Open Addressing example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
