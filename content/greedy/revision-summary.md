# Greedy — Revision Summary

## Key idea

Reconstruct the example from memory. Compare your final answer with the last step.

Select the maximum number of non-overlapping activities by increasing finish time.

## Worked example

1. Choose [1, 2) first. Set the free time to 2. <!--3d row *1–2 1–4 3–5 5–6-->
2. Skip the second activity, which starts too early. Choose [3, 5). <!--3d row +1–2 ~1–4 *3–5-->
3. Choose [5, 6) at the exact boundary. Three activities fit. <!--3d row +1–2 ~1–4 +3–5 +5–6-->

## Python example

```python
activities = [(1, 2), (1, 4), (3, 5), (5, 6)]
end, count = -float("inf"), 0
for start, finish in sorted(activities, key=lambda a: a[1]):
    if start >= end:
        count += 1
        end = finish
print(count)  # 3
```

## Cost

O(n log n) time including sorting.

## Review the chapter

- A greedy rule needs a proof that its local decision preserves an optimal solution.
- Select the maximum number of non-overlapping activities by increasing finish time.
- When items can be divided, taking the highest value per unit weight first maximizes value.
- For unweighted scheduling, sort by finish time and keep the last accepted finish as a boundary.
- Huffman coding merges the two least frequent nodes so rare symbols can sit deeper in a prefix tree.
- An exchange argument replaces the first decision of an optimal solution with a greedy choice while preserving feasibility.

## Practice

- Repeat the Activity Selection example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
