# Interview Preparation — Communication

## Key idea

Describe what remains true after each iteration so the reasoning can be checked aloud.

## Worked example

1. State the invariant. The saved maximum is the largest value seen so far. <!--3d row *3 8 5-->
2. Explain the change. Eight exceeds the current maximum 3, so replace it. <!--3d row 3 *8 5-->
3. Five cannot improve 8. All inputs have been checked, which proves the answer. <!--3d row 3 +8 ~5-->

## Cost

O(n) time and O(1) extra space for a running maximum.

## Practice

- Repeat the Communication example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
