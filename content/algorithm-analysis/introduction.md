# Algorithm Analysis — Introduction

## Key idea

Trace the first move and identify the rule behind it.

Input size counts the units of work an algorithm receives. The largest stored number may be unrelated to that count.

## Worked example

1. This list has three elements, so n = 3. <!--3d row *3 9 42-->
2. Replace 42 with 999. A scan still makes three visits. <!--3d row 3 9 *999-->
3. Appending one item changes n to 4. A scan now makes four visits. <!--3d row 3 9 999 +1-->

## Cost

O(n) time to scan n entries.

## What comes next

- Operation Counting — Counting one repeatable operation gives a machine-independent measure of work.
- Best Average Worst Case — Best, average and worst cases compare inputs of the same size under a chosen cost model.
- Asymptotic Notation — Asymptotic notation describes how a cost grows beyond a threshold. Constants can change the measured time without changing the growth class.
- Recurrence Basics — A recurrence adds the cost of recursive calls to the work done within the current call.

## Practice

- Repeat the Input Size example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
