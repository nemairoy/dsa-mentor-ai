# Binary trees — Preorder

## Key idea

Preorder processes the root, then the left subtree, then the right subtree.

## Reasoning

Preorder records a node before descending into either child. Parents appear before their descendants, which helps when constructing a copy. Preserving an exact binary shape in a serialization also requires recording missing children.

## Worked example

1. Record root 8 immediately. <!--3d tree *8 3 10 1 6-->
2. Enter the left subtree and record 3. <!--3d tree +8 *3 10 1 6-->
3. Visit its left leaf 1. <!--3d tree +8 +3 10 *1 6-->
4. Visit its right leaf 6 before returning. <!--3d tree +8 +3 10 +1 *6-->
5. Finish with 10. Preorder is [8, 3, 1, 6, 10]. <!--3d tree +8 +3 +10 +1 +6-->

## Second example

### A right-heavy tree

6. Preorder records a node on entry. A has no left child, so descend directly to B. <!--3d tree *A · B · · C D-->
7. Record B before exploring either of its children. The root-first rule applies inside every subtree. <!--3d tree +A · *B · · C D-->
8. The left subtree of B contains only C. Finish it before following the other link. <!--3d tree +A · +B · · *C D-->
9. D completes the right subtree. Returning to the root emits no additional labels. <!--3d tree +A · +B · · +C +D-->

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

Give the preorder sequence for root 5 with left child 2, right child 9 and a right child 4 under 2.
