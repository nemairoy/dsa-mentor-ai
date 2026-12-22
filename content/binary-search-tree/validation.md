# Binary search trees — Validation

## Key idea

Validation propagates an allowed interval from all ancestors. A local parent check alone can miss violations.

## Reasoning

Pass an open interval down the tree. A left child inherits its parent’s lower limit and takes the parent key as the new upper limit. A right child gets the opposite update. Validate each key against both limits.

## Worked example

1. The left subtree must contain only keys below 8. <!--3d tree *8 3 10 1 9-->
2. The right child of 3 must be above 3 and below 8. <!--3d tree 8 *3 10 1 9-->
3. Nine exceeds the inherited upper bound. This tree is invalid. <!--3d tree 8 3 10 1 ~9-->

## Second example

### The opposite violation

4. The entire right subtree inherits a strict lower bound of eight. <!--3d tree *8 3 12 · · 7-->
5. A left descendant of 12 must satisfy both the root’s lower bound and its parent’s upper bound. <!--3d tree 8 3 *12 · · 7-->
6. Seven is smaller than its parent, which looks locally correct. The inherited bound exposes the error. <!--3d tree 8 3 12 · · *7-->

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

A root 12 has a right child 18 whose left child is 10. State the two bounds that expose the error.
