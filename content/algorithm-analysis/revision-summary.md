# Algorithm Analysis — Revision Summary

## Key idea

Reconstruct the example from memory. Compare your final answer with the last step.

Counting one repeatable operation gives a machine-independent measure of work.

## Worked example

1. Count comparisons during a search for 7. The first comparison fails. <!--3d row *4 2 7-->
2. The second comparison also fails. <!--3d row ~4 *2 7-->
3. The third succeeds. A missing key would require all three comparisons as well. <!--3d row ~4 ~2 +7-->

## Cost

O(n) time and O(1) extra space.

## Review the chapter

- Input size counts the units of work an algorithm receives. The largest stored number may be unrelated to that count.
- Counting one repeatable operation gives a machine-independent measure of work.
- Best, average and worst cases compare inputs of the same size under a chosen cost model.
- Asymptotic notation describes how a cost grows beyond a threshold. Constants can change the measured time without changing the growth class.
- A recurrence adds the cost of recursive calls to the work done within the current call.

## Practice

- Repeat the Operation Counting example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
