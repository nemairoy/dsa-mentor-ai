# Linked List — Traversal

## Key idea

Traversal follows one next pointer at a time until it reaches null.

## Worked example

1. Read 3 from the head. <!--3d chain *3 1 4-->
2. Follow the first link and read 1. <!--3d chain +3 *1 4-->
3. Visit 4. Its next pointer is null, so the traversal ends. <!--3d chain +3 +1 +4-->

## Python example

```python
links = {3: 1, 1: 4, 4: None}
node, order = 3, []
while node is not None:
    order.append(node)
    node = links[node]
print(order)  # [3, 1, 4]
```

## Cost

O(n) time and O(1) extra space.

## Practice

- Repeat the Traversal example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
