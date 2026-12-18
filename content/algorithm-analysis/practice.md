# Algorithm Analysis — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

A recurrence adds the cost of recursive calls to the work done within the current call.

## Worked example

1. Divide a size-four problem into two halves and budget four units to combine them. <!--3d tree *4 2 2 1 1 1 1-->
2. Both halves split again. Their combination work totals four units as well. <!--3d tree 4 *2 *2 1 1 1 1-->
3. Single items stop the descent. Each merge level costs n and there are log₂ n merge levels. <!--3d tree 4 2 2 +1 +1 +1 +1-->

## Cost

Θ(n log n) time for two equal recursive halves and linear merging.

## Practice

- Repeat the Recurrence Basics example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
