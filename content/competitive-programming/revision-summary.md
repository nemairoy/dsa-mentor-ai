# Competitive Programming — Revision Summary

## Key idea

Reconstruct the example from memory. Compare your final answer with the last step.

Estimate work at the largest allowed input before selecting an algorithm.

## Worked example

1. Double an input from 2 to 4 to 8. A scan doubles its work each time. <!--3d bars *2 4 8-->
2. A pair of full nested loops instead runs 4, 16 and 64 iterations. <!--3d bars *4 *16 *64-->
3. At n = 100,000 a scan takes 100,000 visits while the nested loops take ten billion. <!--3d bars +8 ~64-->

## Cost

Linear work grows as O(n) while pair enumeration grows as O(n²).

## Review the chapter

- Read the specified number of tokens and print only the required result.
- Estimate work at the largest allowed input before selecting an algorithm.
- Pick a pattern by identifying which work the queries repeat.
- Reduce a failing test to the smallest example and check the first incorrect state.
- Separate parsing, solving and output so each part can be tested independently.
- Target a specific weakness and retest it later without the solution visible.

## Practice

- Repeat the Constraints Analysis example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
