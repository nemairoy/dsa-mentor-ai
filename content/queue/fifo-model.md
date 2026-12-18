# Queue — Fifo Model

## Key idea

A queue serves arrivals in first-in, first-out order.

## Worked example

1. Customer A arrived before B and stands at the front. <!--3d row *A B-->
2. Append C at the rear without changing who is next. <!--3d row A B *C-->
3. Serve A first. B becomes the new front. <!--3d row +B C-->

## Python example

```python
from collections import deque
q = deque(["A", "B"])
q.append("C")
print(q.popleft(), list(q))  # A ['B', 'C']
```

## Cost

O(1) time per operation with a deque.

## Practice

- Repeat the Fifo Model example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
