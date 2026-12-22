# Binary trees — Level Order

## Key idea

Level order uses a queue with left children inserted before right children.

## Reasoning

A queue holds discovered nodes in service order. Appending children behind every waiting node prevents deeper nodes from overtaking a shallower level. Capture the queue size at the start of a level to group its output.

## Worked example

1. Visit 8 and enqueue [3, 10]. <!--3d tree *8 3 10 1 6-->
2. Remove 3 and append its children. The queue becomes [10, 1, 6]. <!--3d tree +8 *3 10 1 6-->
3. Visit 10. It has no children. <!--3d tree +8 +3 *10 1 6-->
4. Drain 1 and 6. The order is [8, 3, 10, 1, 6]. <!--3d tree +8 +3 +10 +1 +6-->

## Second example

### A gap on the second level

5. Read a sparse tree by levels. Queue real nodes only and ignore empty child slots. <!--3d tree *A B C · D E ·-->
6. Remove A and append B then C. These two nodes form the complete next level. <!--3d tree +A *B *C · D E ·-->
7. B has only a right child D. Append D behind C so deeper nodes cannot overtake their parents’ level. <!--3d tree +A +B C · *D E ·-->
8. C adds E behind D. Removing the remaining nodes visits the final level left to right. <!--3d tree +A +B +C · +D +E ·-->

## Python example

```python
from collections import deque
children = {8: [3, 10], 3: [1, 6]}
q, order = deque([8]), []
while q:
    node = q.popleft()
    order.append(node)
    q.extend(children.get(node, []))
print(order)  # [8, 3, 10, 1, 6]
```

## Cost

O(n) time and O(w) queue space.

## Practice

Queue a root with children B and C. If B has one child and C has two, record the queue after each removal.
