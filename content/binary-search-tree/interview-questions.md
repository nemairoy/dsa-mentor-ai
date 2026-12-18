# Binary Search Tree — Interview Questions

## Key idea

Explain your choice aloud. What condition makes each move safe, and when would it fail?

Floor is the largest key at most the target. Ceiling is the smallest key at least the target.

## Worked example

1. For target 7, save 8 as a possible ceiling and move left. <!--3d tree *8 3 10 1 6-->
2. Save 3 as a possible floor and move right. <!--3d tree 8 *3 10 1 6-->
3. Six improves the floor. Its right child is empty, so the bounds are 6 and 8. <!--3d tree +8 3 10 1 +6-->

## Cost

O(h) time and O(1) extra space.

## Interview prompts

- What would you check before applying Floor Ceil?
- What changes if the input doubles?
- Which assumption would you test first?

## Practice

- Repeat the Floor Ceil example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
