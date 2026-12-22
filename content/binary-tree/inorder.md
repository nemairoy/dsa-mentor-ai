# Binary trees — Inorder

## Key idea

Inorder processes the left subtree, then the node, then the right subtree.

## Reasoning

Inorder finishes the left subtree, records the current node and then visits the right subtree. A valid binary search tree yields sorted output because those entire subtrees obey inherited key bounds.

## Worked example

1. Descend left until reaching 1. Record it. <!--3d tree 8 3 10 *1 6-->
2. Return to 3 and record it. <!--3d tree 8 *3 10 +1 6-->
3. Visit 6 to finish the left subtree. <!--3d tree 8 +3 10 +1 *6-->
4. Record the root 8 now that its left subtree is complete. <!--3d tree *8 +3 10 +1 +6-->
5. Finish at 10. The order [1, 3, 6, 8, 10] is sorted because this example is a BST. <!--3d tree +8 +3 +10 +1 +6-->

## Second example

### An unordered tree

6. This binary tree has no search-order guarantee. Inorder still starts with the leftmost node. <!--3d tree 7 *9 2-->
7. Emit the root only after the left subtree finishes. The output already decreases from 9 to 7. <!--3d tree *7 +9 2-->
8. The traversal is correct. Sorted output also requires the binary search tree property. <!--3d tree +7 +9 +2-->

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

Swap the root’s two children in a three-node search tree. Compare inorder sequences before and after.
