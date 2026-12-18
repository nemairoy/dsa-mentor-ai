# Segment Tree — Interview Questions

## Key idea

Explain your choice aloud. What condition makes each move safe, and when would it fail?

Lazy propagation updates a covered aggregate immediately and defers work on descendants until needed.

## Worked example

1. Add 2 to all four elements. The sum increases by 8. <!--3d tree *11 3 8 2 1 5 3-->
2. Store 19 at the root and a pending addition of 2. Children still hold earlier sums. <!--3d tree +19 3 8 2 1 5 3-->
3. When descending, push the tag. Each child gains 2 × 2 = 4 and inherits a pending tag. <!--3d tree 19 *7 *12 2 1 5 3-->
4. Clear the root tag to avoid applying it twice. The left range now returns 7. <!--3d tree 19 +7 +12 2 1 5 3-->

## Cost

O(log n) time per range add or sum with lazy tags.

## Interview prompts

- What would you check before applying Lazy Propagation?
- What changes if the input doubles?
- Which assumption would you test first?

## Practice

- Repeat the Lazy Propagation example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
