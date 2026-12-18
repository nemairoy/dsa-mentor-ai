# Dynamic Programming — Knapsack

## Key idea

In 0/1 knapsack each item may be taken once. Update capacities downward to prevent reuse.

## Worked example

1. Use capacities 0 through 5. The first item weighs 2 and is worth 3. <!--3d row 0 0 *0 0 0 0-->
2. Capacities at least 2 can now earn 3. Consider a second item of weight 3 and value 4. <!--3d row 0 0 +3 +3 +3 +3-->
3. At capacity 5 add 4 to the previous value at 2. This beats 3. <!--3d row 0 0 3 3 3 *7-->
4. Finish downward. Capacity 5 takes both items for value 7. <!--3d row 0 0 3 +4 +4 +7-->

## Python example

```python
best = [0] * 6
for weight, value in [(2, 3), (3, 4)]:
    for w in range(5, weight - 1, -1):
        best[w] = max(best[w], value + best[w-weight])
print(best[5])  # 7
```

## Cost

O(nW) time and O(W) space for integer capacity W.

## Practice

- Repeat the Knapsack example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
