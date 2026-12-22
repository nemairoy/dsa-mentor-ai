# Dynamic programming — Optimal Substructure

## Key idea

Optimal substructure lets the optimum for a prefix be built from smaller optima.

## Reasoning

For each allowed final decision, identify the smaller independent problem left behind. If a better solution existed for that smaller problem, replacing its part would improve the whole answer. This lets the transition use its optimum alone.

## Worked example

1. Choose non-adjacent values. The first prefix has best sum 2. <!--3d row *2 7 9 3-->
2. For two positions the larger of 2 and 7 is 7. <!--3d row 2 *7 9 3-->
3. Taking 9 adds the best prefix two positions back, giving 11. <!--3d row +2 7 *9 3-->
4. Taking 3 would give 7 + 3 = 10. Keep 11 by skipping it. <!--3d row +2 ~7 +9 ~3-->

## Second example

### A greedy trap

5. Choose nonadjacent entries for the largest sum. Picking 6 immediately rules out both neighbors. <!--3d row 4 *6 4-->
6. If the middle is omitted, the outer entries can coexist. Each belongs to the best solution on its side. <!--3d row *4 ~6 *4-->
7. The largest individual value need not appear in the best total. Compare both decisions before committing. <!--3d row +4 ~6 +4-->

## Python example

```python
older = previous = 0
for weight in [2, 7, 9, 3]:
    older, previous = previous, max(previous, older + weight)
print(previous)  # 11
```

## Cost

O(n) time and O(1) rolling space.

## Practice

For [3, 8, 6], compare taking and skipping the final entry when adjacent entries cannot both be chosen.
