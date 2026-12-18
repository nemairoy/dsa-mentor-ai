# Segment Tree — Revision Summary

## Key idea

Reconstruct the example from memory. Compare your final answer with the last step.

A sum segment tree stores input values in leaves and range sums in parents.

## Worked example

1. Initialize the four leaves from the array. <!--3d tree · · · *2 *1 *5 *3-->
2. Add adjacent pairs to get 3 and 8. <!--3d tree · *3 *8 +2 +1 +5 +3-->
3. Combine both halves to obtain 11 for the entire interval. <!--3d tree +11 +3 +8 2 1 5 3-->

## Python example

```python
values = [2, 1, 5, 3]
n = len(values)
tree = [0] * n + values
for i in range(n - 1, 0, -1):
    tree[i] = tree[2*i] + tree[2*i+1]
print(tree[1])  # 11
```

## Cost

O(n) time and O(n) space.

## Review the chapter

- An inclusive range query combines the requested positions using an associative operation.
- A sum segment tree stores input values in leaves and range sums in parents.
- Use a stored aggregate for a fully covered interval. Descend only through partial overlaps.
- Changing one value affects only its leaf and ancestors.
- Lazy propagation updates a covered aggregate immediately and defers work on descendants until needed.
- The same interval decomposition works for sum, minimum and maximum if the merge operation and neutral element agree.

## Practice

- Repeat the Build example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
