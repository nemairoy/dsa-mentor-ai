# Tree Fundamentals — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

A recursive tree algorithm combines answers returned by smaller subtrees.

## Worked example

1. For a subtree sum, each leaf returns its own value. <!--3d tree 8 3 *10 *1 *6-->
2. Node 3 returns 3 + 1 + 6 = 10. <!--3d tree 8 *3 +10 +1 +6-->
3. The root combines 8 with 10 from each side. The total is 28. <!--3d tree +8 +3 +10 +1 +6-->

## Python example

```python
children = {8: [3, 10], 3: [1, 6]}
def subtree_sum(node):
    return node + sum(subtree_sum(c) for c in children.get(node, []))
print(subtree_sum(8))  # 28
```

## Cost

O(n) time and O(h) recursive space.

## Practice

- Repeat the Tree Recursion example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
