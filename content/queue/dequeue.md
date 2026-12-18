# Queue — Dequeue

## Key idea

Dequeue removes the front item. A moving head avoids shifting the rest.

## Worked example

1. Read 10 at the front. <!--3d row *10 20 30 40-->
2. Return 10 and advance the head to 20. <!--3d row ~· *20 30 40-->
3. Another dequeue returns 20. The remaining queue begins with 30. <!--3d row ~· ~· +30 40-->

## Python example

```python
from collections import deque
q = deque([10, 20, 30, 40])
q.popleft()
q.popleft()
print(list(q))  # [30, 40]
```

## Cost

O(1) time with a linked queue or ring buffer.

## Practice

- Repeat the Dequeue example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
