# DP patterns — Transition Design

## Key idea

A recurrence covers every legal final decision and combines it with a compatible earlier state.

## Reasoning

Split the possible optimal solutions into cases according to their final action. For nonadjacent sums the cases are skipping the final value or taking it and excluding its neighbor. The larger valid total becomes the answer.

## Worked example

1. Consider whether the last value 3 should be taken. <!--3d row *2 7 9 3-->
2. Skipping 3 keeps the best sum through 9, which is 11. <!--3d row +2 ~7 +9 ~3-->
3. Taking 3 permits the best sum through 7, producing 10. <!--3d row ~2 *7 ~9 *3-->
4. Choose the larger of the two results. These cases cover all valid solutions. <!--3d row +2 ~7 +9 ~3-->

## Second example

### A tie between choices

5. The best nonadjacent sum from one positive value takes that value. <!--3d row *2 4 2-->
6. For two entries, taking 4 is better than keeping 2. This becomes the skip option for the last step. <!--3d row ~2 *4 2-->
7. Taking the final 2 excludes 4 but permits the first 2. Both transitions now give four. <!--3d row *2 ~4 *2-->
8. The optimum value is unique even though two selections achieve it. Save a tie rule if the actual indices are required. <!--3d row +2 ~4 +2-->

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

Write the two transition candidates for the final value of [4, 1, 5, 3]. Which earlier prefix does each one use?
