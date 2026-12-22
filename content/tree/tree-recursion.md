# Tree fundamentals — Tree recursion

## Key idea

A recursive tree algorithm combines answers returned by smaller subtrees.

## Reasoning

Define a result for an empty child, recursively compute each child’s answer, then combine them with the current node. Choosing zero for empty sums or sizes lets the same rule handle a leaf or a missing sibling.

## Worked example

1. For a subtree sum, each leaf returns its own value. <!--3d tree 8 3 *10 *1 *6-->
2. Node 3 returns 3 + 1 + 6 = 10. <!--3d tree 8 *3 +10 +1 +6-->
3. The root combines 8 with 10 from each side. The total is 28. <!--3d tree +8 +3 +10 +1 +6-->

## Second example

### Count the nodes

4. Count nodes instead of summing their labels. Every absent child contributes zero, so leaf C returns one. <!--3d tree A B *C D ·-->
5. B counts itself, D and its empty right subtree. The result is two. <!--3d tree A *B +C +D ·-->
6. Each subtree returns a count. The root contributes exactly one additional node. <!--3d tree +A +B +C +D ·-->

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

Write a subtree-size rule. Apply it at each node of a tree with three leaves and two internal nodes.
