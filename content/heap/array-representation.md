# Heap — Array Representation

## Key idea

A zero-based heap stores siblings next to each other in level order.

## Worked example

1. The root occupies slot 0. <!--3d row *2 5 3 9 7-->
2. Children of slot i are at 2i + 1 and 2i + 2, here 1 and 2. <!--3d row 2 *5 *3 9 7-->
3. Slot 1 has children at 3 and 4. Their parent is floor((i − 1) / 2). <!--3d row 2 +5 3 *9 *7-->

## Cost

O(1) time per parent or child calculation.

## Practice

- Repeat the Array Representation example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
