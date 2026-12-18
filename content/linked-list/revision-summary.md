# Linked List — Revision Summary

## Key idea

Reconstruct the example from memory. Compare your final answer with the last step.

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

## Review the chapter

- A singly linked node holds a value and a reference to its successor.
- Traversal follows one next pointer at a time until it reaches null.
- Inserting a node requires preserving the old successor before changing the predecessor.
- Remove a node by linking its predecessor directly to its successor.
- Linked-list search compares the current node before advancing the pointer.
- Reverse one link at a time after saving the unread suffix. The previous pointer becomes the new head.
- Two pointers moving at different speeds reveal the midpoint without counting nodes first.
- Floyd’s cycle test advances slow once and fast twice. A meeting after movement proves there is a cycle.

## Practice

- Repeat the Traversal example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
