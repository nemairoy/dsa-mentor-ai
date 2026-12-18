# Advanced Dynamic Programming — Transition Design

## Key idea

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

## Practice

- Repeat the Transition Design example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
