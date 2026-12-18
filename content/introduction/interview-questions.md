# Introduction — Interview Questions

## Key idea

Explain your choice aloud. What condition makes each move safe, and when would it fail?

A dry run follows real inputs through each instruction and records the state after the instruction.

## Worked example

1. Start with a total of zero and process 3. The total becomes 3. <!--3d row *3 1 4-->
2. Process 1. The sum of the first two items is now 4. <!--3d row +3 *1 4-->
3. Add 4. All three items sum to 8. <!--3d row +3 +1 +4-->

## Cost

O(n) time for one pass.

## Interview prompts

- What would you check before applying Dry Run?
- What changes if the input doubles?
- Which assumption would you test first?

## Practice

- Repeat the Dry Run example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
