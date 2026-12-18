# Binary Search Tree — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

Validation propagates an allowed interval from all ancestors. A local parent check alone can miss violations.

## Worked example

1. The left subtree must contain only keys below 8. <!--3d tree *8 3 10 1 9-->
2. The right child of 3 must be above 3 and below 8. <!--3d tree 8 *3 10 1 9-->
3. Nine exceeds the inherited upper bound. This tree is invalid. <!--3d tree 8 3 10 1 ~9-->

## Python example

```python
tree = {8: (3, 10), 3: (1, 9)}
def valid(node, low, high):
    if node is None:
        return True
    left, right = tree.get(node, (None, None))
    return (low < node < high and valid(left, low, node)
            and valid(right, node, high))
print(valid(8, -float("inf"), float("inf")))  # False
```

## Cost

O(n) time and O(h) stack space.

## Practice

- Repeat the Validation example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
