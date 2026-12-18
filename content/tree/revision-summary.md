# Tree Fundamentals — Revision Summary

## Key idea

Reconstruct the example from memory. Compare your final answer with the last step.

Depth counts edges from the root. Height counts edges on the longest downward path.

## Worked example

1. The root A has depth zero. <!--3d tree *A B C D E-->
2. B is one edge below A and one edge above its leaves. <!--3d tree A *B C D E-->
3. D has depth two and height zero. A has height two. <!--3d tree A B C +D +E-->

## Python example

```python
children = {"A": ["B", "C"], "B": ["D", "E"]}
def height(node):
    return 1 + max((height(c) for c in children.get(node, [])), default=-1)
print(height("A"))  # 2
```

## Cost

O(n) time and O(h) recursive space to compute height.

## Review the chapter

- A tree links a root to subtrees. Each non-root node has exactly one parent.
- Depth counts edges from the root. Height counts edges on the longest downward path.
- Traversal order depends on when the parent is visited relative to its children.
- A FIFO queue visits all nodes of one depth before the next.
- A binary tree distinguishes left and right child positions and allows either to be empty.
- A recursive tree algorithm combines answers returned by smaller subtrees.

## Practice

- Repeat the Node Depth Height example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
