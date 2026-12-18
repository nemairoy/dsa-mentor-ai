# Deque — Pop Back

## Key idea

Pop-back removes the rear without moving the other items.

## Worked example

1. Save C from the rear. <!--3d row A B *C-->
2. Move the rear back to index 1. <!--3d row A *B ~·-->
3. Return C. The preceding item B is now last. <!--3d row A +B ~·-->

## Cost

O(1) time.

## Practice

- Repeat the Pop Back example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
