# Binary Tree — Preorder

## Key idea

Preorder processes the root, then the left subtree, then the right subtree.

## Worked example

1. Record root 8 immediately. <!--3d tree *8 3 10 1 6-->
2. Enter the left subtree and record 3. <!--3d tree +8 *3 10 1 6-->
3. Visit its left leaf 1. <!--3d tree +8 +3 10 *1 6-->
4. Visit its right leaf 6 before returning. <!--3d tree +8 +3 10 +1 *6-->
5. Finish with 10. Preorder is [8, 3, 1, 6, 10]. <!--3d tree +8 +3 +10 +1 +6-->

## Python example

```python
tree = {8: (3, 10), 3: (1, 6)}
def walk(node):
    if node is None:
        return
    left, right = tree.get(node, (None, None))
    yield node
    yield from walk(left)
    yield from walk(right)
print(*walk(8))  # 8 3 1 6 10
```

## Cost

O(n) time and O(h) stack space.

## Practice

- Repeat the Preorder example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
