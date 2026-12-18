# Advanced Dynamic Programming — Interview Questions

## Key idea

Explain your choice aloud. What condition makes each move safe, and when would it fail?

Use a bitmask to represent which jobs have been assigned. The number of set bits identifies the next worker.

## Worked example

1. Two workers have job costs [2, 5] and [4, 1]. Mask 00 starts with cost zero. <!--3d row *00 01 10 11-->
2. Give the first worker job zero for 2 or job one for 5. Store both possibilities. <!--3d row 00 *01 *10 11-->
3. Finish either assignment. The full mask costs min(2 + 1, 5 + 4) = 3. <!--3d row 00 +01 ~10 +11-->

## Cost

O(n·2ⁿ) time and O(2ⁿ) space for subset assignment DP.

## Interview prompts

- What would you check before applying DP On Bitmasks?
- What changes if the input doubles?
- Which assumption would you test first?

## Practice

- Repeat the DP On Bitmasks example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
