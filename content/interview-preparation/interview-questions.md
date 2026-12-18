# Interview Preparation — Interview Questions

## Key idea

Explain your choice aloud. What condition makes each move safe, and when would it fail?

Choose tests that force different branches, especially boundaries and repeated values.

## Worked example

1. An empty input must return −1 without reading a position. <!--3d row *∅-->
2. A one-item input containing the target 4 must return index 0. <!--3d row *4-->
3. For duplicate matches require the first index. Returning the last would fail this case. <!--3d row +4 2 ~4-->

## Cost

O(n) time per linear-search test.

## Interview prompts

- What would you check before applying Edge Cases?
- What changes if the input doubles?
- Which assumption would you test first?

## Practice

- Repeat the Edge Cases example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
