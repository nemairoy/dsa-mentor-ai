# Segment Tree — Build

## Key idea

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

## Practice

- Repeat the Build example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
