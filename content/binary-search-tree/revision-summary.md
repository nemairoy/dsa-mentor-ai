# Binary Search Tree — Revision Summary

## Key idea

Reconstruct the example from memory. Compare your final answer with the last step.

Each comparison selects the only BST subtree that could contain the target.

## Worked example

1. Search for 6. It is below 8, so move left. <!--3d tree *8 3 10 1 6-->
2. Six exceeds 3, so move right. <!--3d tree 8 *3 ~10 1 6-->
3. The key matches 6. Stop after three comparisons. <!--3d tree 8 3 ~10 ~1 +6-->

## Python example

```python
tree = {8: (3, 10), 3: (1, 6)}
node, target = 8, 6
while node is not None and node != target:
    left, right = tree.get(node, (None, None))
    node = left if target < node else right
print(node)  # 6
```

## Cost

O(h) time and O(1) iterative space.

## Review the chapter

- In a strict BST every value in the left subtree is smaller than the root and every value on the right is larger.
- Each comparison selects the only BST subtree that could contain the target.
- Insertion follows a search path until it finds an empty child slot.
- Delete a two-child node by replacing it with its inorder successor and removing the original successor.
- Inorder yields ascending values because the entire left subtree precedes each root.
- Floor is the largest key at most the target. Ceiling is the smallest key at least the target.
- Validation propagates an allowed interval from all ancestors. A local parent check alone can miss violations.

## Practice

- Repeat the Search example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
