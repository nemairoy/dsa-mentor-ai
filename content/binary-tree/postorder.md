# Binary Tree — Postorder

## Key idea

Postorder finishes both child subtrees before processing their parent.

## Worked example

1. Begin at the leftmost leaf 1. <!--3d tree 8 3 10 *1 6-->
2. Process its sibling 6. <!--3d tree 8 3 10 +1 *6-->
3. Both children are finished. Record 3. <!--3d tree 8 *3 10 +1 +6-->
4. Process the right subtree, which contains only 10. <!--3d tree 8 +3 *10 +1 +6-->
5. Record 8 last. The order is [1, 6, 3, 10, 8]. <!--3d tree +8 +3 +10 +1 +6-->

## Python example

```python
tree = {8: (3, 10), 3: (1, 6)}
def walk(node):
    if node is None:
        return
    left, right = tree.get(node, (None, None))
    yield from walk(left)
    yield from walk(right)
    yield node
print(*walk(8))  # 1 6 3 10 8
```

## Cost

O(n) time and O(h) stack space.

## Practice

- Repeat the Postorder example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
