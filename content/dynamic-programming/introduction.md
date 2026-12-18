# Dynamic Programming — Introduction

## Key idea

Trace the first move and identify the rule behind it.

Overlapping subproblems occur when different branches request the same state.

## Worked example

1. Expand F4 into F3 and F2. <!--3d tree *F4 F3 F2 F2 F1-->
2. F3 requests F2 again as well as F1. <!--3d tree F4 *F3 F2 *F2 F1-->
3. Cache F2 = 1 once. Both branches can reuse that result. <!--3d tree F4 F3 +F2 +F2 F1-->

## Cost

O(n) time and O(n) space with memoization.

## What comes next

- Optimal Substructure — Optimal substructure lets the optimum for a prefix be built from smaller optima.
- Memoization — Memoization stores each requested result so a later call can return it immediately.
- Tabulation — Tabulation fills states in dependency order, starting from known base values.
- Knapsack — In 0/1 knapsack each item may be taken once. Update capacities downward to prevent reuse.
- LCS — Longest common subsequence preserves order but permits gaps. Matching characters extend a diagonal result.
- LIS — For each length keep the smallest possible tail of an increasing subsequence.

## Practice

- Repeat the Overlapping Subproblems example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
