# Binary Tree — Level Order

## Key idea

Level order uses a queue with left children inserted before right children.

## Worked example

1. Visit 8 and enqueue [3, 10]. <!--3d tree *8 3 10 1 6-->
2. Remove 3 and append its children. The queue becomes [10, 1, 6]. <!--3d tree +8 *3 10 1 6-->
3. Visit 10. It has no children. <!--3d tree +8 +3 *10 1 6-->
4. Drain 1 and 6. The order is [8, 3, 10, 1, 6]. <!--3d tree +8 +3 +10 +1 +6-->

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

- Repeat the Level Order example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
