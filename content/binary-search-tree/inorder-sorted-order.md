# Binary Search Tree — Inorder Sorted Order

## Key idea

Inorder yields ascending values because the entire left subtree precedes each root.

## Worked example

1. Start at the minimum, 1. <!--3d tree 8 3 10 *1 6-->
2. Record 3 and then its right child 6. <!--3d tree 8 *3 10 +1 *6-->
3. Record 8 and 10 to produce [1, 3, 6, 8, 10]. <!--3d tree +8 +3 +10 +1 +6-->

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

- Repeat the Inorder Sorted Order example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
