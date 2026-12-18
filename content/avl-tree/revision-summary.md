# AVL Tree — Revision Summary

## Key idea

Reconstruct the example from memory. Compare your final answer with the last step.

A rotation changes the root of a subtree without changing its inorder sequence.

## Worked example

1. Node 8 leans left. Promote its left child 4. <!--3d tree *8 4 · 2 6-->
2. Save the middle subtree 6. It must stay between 4 and 8. <!--3d tree 8 *4 · 2 *6-->
3. Make 8 the right child of 4 and attach 6 to the left of 8. Inorder remains 2, 4, 6, 8. <!--3d tree +4 +2 +8 · · +6 ·-->

## Python example

```python
# Nodes are stored as [left child, right child].
tree = {8: [4, None], 4: [2, 6]}
def rotate_right(root):
    pivot = tree[root][0]
    tree[root][0] = tree[pivot][1]
    tree[pivot][1] = root
    return pivot
print(rotate_right(8), tree[8][0])  # 4 6
```

## Cost

O(1) time per rotation.

## Review the chapter

- The AVL balance factor equals left height minus right height. Its absolute value must be at most one.
- A rotation changes the root of a subtree without changing its inorder sequence.
- An outer insertion needs a single rotation. Left-left rotates right, and right-right rotates left.
- An inner imbalance needs two rotations. First straighten the child, then rotate the root.
- Insert as in a BST, update heights on the return path and repair the first unbalanced ancestor.
- AVL deletion may reduce a subtree height, so check every ancestor on the return path.

## Practice

- Repeat the Rotations example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
