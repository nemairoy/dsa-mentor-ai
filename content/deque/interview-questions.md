# Deque — Interview Questions

## Key idea

Explain your choice aloud. What condition makes each move safe, and when would it fail?

Pop-back removes the rear without moving the other items.

## Worked example

1. Save C from the rear. <!--3d row A B *C-->
2. Move the rear back to index 1. <!--3d row A *B ~·-->
3. Return C. The preceding item B is now last. <!--3d row A +B ~·-->

## Cost

O(1) time.

## Interview prompts

- What would you check before applying Pop Back?
- What changes if the input doubles?
- Which assumption would you test first?

## Practice

- Repeat the Pop Back example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
