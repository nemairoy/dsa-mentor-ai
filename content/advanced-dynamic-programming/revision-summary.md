# Advanced Dynamic Programming — Revision Summary

## Key idea

Reconstruct the example from memory. Compare your final answer with the last step.

A recurrence covers every legal final decision and combines it with a compatible earlier state.

## Worked example

1. Consider whether the last value 3 should be taken. <!--3d row *2 7 9 3-->
2. Skipping 3 keeps the best sum through 9, which is 11. <!--3d row +2 ~7 +9 ~3-->
3. Taking 3 permits the best sum through 7, producing 10. <!--3d row ~2 *7 ~9 *3-->
4. Choose the larger of the two results. These cases cover all valid solutions. <!--3d row +2 ~7 +9 ~3-->

## Python example

```python
older = previous = 0
for weight in [2, 7, 9, 3]:
    older, previous = previous, max(previous, older + weight)
print(previous)  # 11
```

## Cost

O(n) time for a constant number of choices per state.

## Review the chapter

- A DP state must contain enough information to make the next choice without looking up the full history.
- A recurrence covers every legal final decision and combines it with a compatible earlier state.
- If a recurrence uses only two preceding states, reuse two variables and discard older answers.
- Tree DP computes each subtree result after all children. For an independent set, store separate take and skip scores.
- Use a bitmask to represent which jobs have been assigned. The number of set bits identifies the next worker.
- Digit DP tracks whether a prefix still equals the bound. A smaller prefix frees the next digit from that restriction.

## Practice

- Repeat the Transition Design example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
