# Introduction — Revision Summary

## Key idea

Reconstruct the example from memory. Compare your final answer with the last step.

Turn a problem statement into a precise input, output and rule before writing code.

## Worked example

1. Find the first even number in this list. Return its index, or −1 if absent. <!--3d row *3 1 4-->
2. Test the values from left to right. Both 3 and 1 are odd. <!--3d row ~3 *1 4-->
3. Four is even. Its index is 2. Test an all-odd list next to check the missing case. <!--3d row ~3 ~1 +4-->

## Cost

O(n) time and O(1) extra space here.

## Review the chapter

- A data structure organizes values. An algorithm specifies the steps for turning those values into an answer.
- Turn a problem statement into a precise input, output and rule before writing code.
- Pseudocode describes a computation without the syntax of a particular language.
- A dry run follows real inputs through each instruction and records the state after the instruction.
- Complexity asks how work grows when the input gets larger.

## Practice

- Repeat the Problem Solving Process example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
