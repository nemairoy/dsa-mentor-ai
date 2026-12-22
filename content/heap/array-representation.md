# Heaps & priority queues — Array Representation

## Key idea

A zero-based heap stores siblings next to each other in level order.

## Reasoning

Level-order storage packs a complete tree into an array. At index i, the child slots are 2i + 1 and 2i + 2. Test each against the heap size because the final parent can have only a left child.

## Worked example

1. The root occupies slot 0. <!--3d row *2 5 3 9 7-->
2. Children of slot i are at 2i + 1 and 2i + 2, here 1 and 2. <!--3d row 2 *5 *3 9 7-->
3. Slot 1 has children at 3 and 4. Their parent is floor((i − 1) / 2). <!--3d row 2 +5 3 *9 *7-->

## Second example

### An incomplete final level

4. The final occupied slot has index five in this zero-based heap. <!--3d row *1 4 2 9 7 3-->
5. Index 5 belongs to the parent at index 2. The value 3 is its left child. <!--3d row 1 4 *2 9 7 *3-->
6. Index 6 is outside the array. Compare with the existing left child only. <!--3d row 1 4 +2 9 7 +3-->

## Cost

O(1) time per parent or child calculation.

## Practice

For seven slots, list both child indices of index 2 and the parent of index 6.
