# Interview Preparation — Revision Summary

## Key idea

Reconstruct the example from memory. Compare your final answer with the last step.

Improve a brute-force pair search by storing information from earlier elements.

## Worked example

1. To find a sum of 9, a nested loop would try each possible pair. <!--3d row *2 7 11 15-->
2. Store 2. On reaching 7, look up the complement 9 − 7. <!--3d row +2 *7 11 15-->
3. The earlier 2 completes the pair. A set avoids rescanning the prefix. <!--3d row +2 +7 ~11 ~15-->

## Cost

O(n) expected time and O(n) space with a hash set.

## Review the chapter

- Ask what the output means before choosing an algorithm, especially when several answers are possible.
- Improve a brute-force pair search by storing information from earlier elements.
- Describe what remains true after each iteration so the reasoning can be checked aloud.
- A dry run records the input and variables after each operation to expose the first incorrect update.
- Choose tests that force different branches, especially boundaries and repeated values.
- A mock interview should connect the contract, reasoning and tests to one concrete solution.

## Practice

- Repeat the Brute Force To Optimal example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
