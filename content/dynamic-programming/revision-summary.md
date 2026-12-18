# Dynamic Programming — Revision Summary

## Key idea

Reconstruct the example from memory. Compare your final answer with the last step.

Optimal substructure lets the optimum for a prefix be built from smaller optima.

## Worked example

1. Choose non-adjacent values. The first prefix has best sum 2. <!--3d row *2 7 9 3-->
2. For two positions the larger of 2 and 7 is 7. <!--3d row 2 *7 9 3-->
3. Taking 9 adds the best prefix two positions back, giving 11. <!--3d row +2 7 *9 3-->
4. Taking 3 would give 7 + 3 = 10. Keep 11 by skipping it. <!--3d row +2 ~7 +9 ~3-->

## Python example

```python
older = previous = 0
for weight in [2, 7, 9, 3]:
    older, previous = previous, max(previous, older + weight)
print(previous)  # 11
```

## Cost

O(n) time and O(1) rolling space.

## Review the chapter

- Overlapping subproblems occur when different branches request the same state.
- Optimal substructure lets the optimum for a prefix be built from smaller optima.
- Memoization stores each requested result so a later call can return it immediately.
- Tabulation fills states in dependency order, starting from known base values.
- In 0/1 knapsack each item may be taken once. Update capacities downward to prevent reuse.
- Longest common subsequence preserves order but permits gaps. Matching characters extend a diagonal result.
- For each length keep the smallest possible tail of an increasing subsequence.

## Practice

- Repeat the Optimal Substructure example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
