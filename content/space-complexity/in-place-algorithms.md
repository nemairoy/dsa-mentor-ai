# Space complexity — In-place algorithms

## Key idea

An in-place reversal reuses the input buffer and a constant number of temporary variables.

## Reasoning

For an in-place reversal, every position outside the moving endpoints already holds its final value. Each swap fixes two more positions. Keeping the endpoints and a temporary value avoids allocating a second sequence.

## Worked example

1. Save an endpoint and swap the outer pair. <!--3d row *1 2 3 *4-->
2. The boundaries move inward without creating another array. <!--3d row +4 *2 *3 +1-->
3. Swap the middle pair to finish. The input itself holds the answer. <!--3d row +4 +3 +2 +1-->

## Second example

### Odd-length reversal

4. Exchange the outside values using one temporary slot. Both move to their final positions. <!--3d row *1 2 3 4 *5-->
5. Move inward and exchange the second pair. The buffer itself carries the result so far. <!--3d row +5 *2 3 *4 +1-->
6. The middle value maps to itself. Stop when the indices meet and avoid an unnecessary self-swap. <!--3d row +5 +4 *3 +2 +1-->

## Cost

O(n) time and O(1) auxiliary space.

## Practice

Trace the reversal of [2, 6, 9] and mark the positions that never move.
