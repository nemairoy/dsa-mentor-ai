# Time Complexity — Interview Questions

## Key idea

Explain your choice aloud. What condition makes each move safe, and when would it fail?

Linear work repeated across logarithmically many levels gives n log n growth.

## Worked example

1. Splitting four elements in half twice reaches singletons. <!--3d tree *4 2 2 1 1 1 1-->
2. Merge the two pairs. Each of four elements participates once at this level. <!--3d tree 4 *2 *2 1 1 1 1-->
3. Merge the two halves. Four more element visits give 4 × log₂ 4 = 8 overall. <!--3d tree +4 +2 +2 1 1 1 1-->

## Cost

Θ(n log n) time.

## Interview prompts

- What would you check before applying N Log N Time?
- What changes if the input doubles?
- Which assumption would you test first?

## Practice

- Repeat the N Log N Time example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
