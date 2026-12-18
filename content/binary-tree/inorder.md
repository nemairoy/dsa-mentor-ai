# Binary Tree — Inorder

## Key idea

Inorder processes the left subtree, then the node, then the right subtree.

## Worked example

1. Descend left until reaching 1. Record it. <!--3d tree 8 3 10 *1 6-->
2. Return to 3 and record it. <!--3d tree 8 *3 10 +1 6-->
3. Visit 6 to finish the left subtree. <!--3d tree 8 +3 10 +1 *6-->
4. Record the root 8 now that its left subtree is complete. <!--3d tree *8 +3 10 +1 +6-->
5. Finish at 10. The order [1, 3, 6, 8, 10] is sorted because this example is a BST. <!--3d tree +8 +3 +10 +1 +6-->

## Python example

```python
tree = {8: (3, 10), 3: (1, 6)}
def walk(node):
    if node is None:
        return
    left, right = tree.get(node, (None, None))
    yield from walk(left)
    yield node
    yield from walk(right)
print(*walk(8))  # 1 3 6 8 10
```

## Cost

O(n) time and O(h) stack space.

## Practice

- Repeat the Inorder example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
