# Interview Preparation — Dry Run

## Key idea

A dry run records the input and variables after each operation to expose the first incorrect update.

## Worked example

1. Trace a running sum initialized to zero. Reading 2 sets it to 2. <!--3d row *2 3 4-->
2. Add 3. The total becomes 5. <!--3d row +2 *3 4-->
3. Add 4 to finish at 9. Check the result separately as 2 + 3 + 4. <!--3d row +2 +3 +4-->

## Cost

O(n) time for n trace entries.

## Practice

- Repeat the Dry Run example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
