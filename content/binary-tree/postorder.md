# Binary trees — Postorder

## Key idea

Postorder finishes both child subtrees before processing their parent.

## Reasoning

Postorder delays the parent until both children finish. It is useful whenever the parent needs child results, such as adding subtree sizes or evaluating an expression from its operands upward.

## Worked example

1. Begin at the leftmost leaf 1. <!--3d tree 8 3 10 *1 6-->
2. Process its sibling 6. <!--3d tree 8 3 10 +1 *6-->
3. Both children are finished. Record 3. <!--3d tree 8 *3 10 +1 +6-->
4. Process the right subtree, which contains only 10. <!--3d tree 8 +3 *10 +1 +6-->
5. Record 8 last. The order is [1, 6, 3, 10, 8]. <!--3d tree +8 +3 +10 +1 +6-->

## Second example

### Evaluate an expression

6. The multiplication root needs both child results. Begin by reading the operands of its left addition. <!--3d tree × add 4 *2 *3-->
7. Both operands are available, so the addition node returns five to its parent. <!--3d tree × *add 4 +2 +3-->
8. The right subtree contains just the value 4. Both inputs to multiplication are now ready. <!--3d tree × +add *4 +2 +3-->
9. Postorder visits an operator after its operands. This permits evaluation from the leaves upward. <!--3d tree +× +add +4 +2 +3-->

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

Write the postorder expression for (2 + 5) × 3. Evaluate it from left to right with a stack.
