# Queue — Introduction

## Key idea

Trace the first move and identify the rule behind it.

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

## What comes next

- Enqueue — Enqueue appends at the rear while leaving the front in place.
- Dequeue — Dequeue removes the front item. A moving head avoids shifting the rest.
- Front Rear — The front identifies the next departure and the rear identifies the latest arrival.
- Circular Queue — Circular queues wrap slot indices using the remainder after division by capacity.
- Implementation Array — Two indices let an array queue advance its front and append at its next free position.
- Implementation Linked List — A linked queue removes at the head and appends through a tail pointer.

## Practice

- Repeat the Fifo Model example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
