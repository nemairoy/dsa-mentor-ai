# Queues — First in, first out (FIFO)

## Key idea

A queue serves arrivals in first-in, first-out order.

## Reasoning

The queue serves the oldest outstanding request. Enqueuing at the rear cannot change the next departure unless the queue was empty. Dequeuing advances the front and leaves the waiting order intact.

## Worked example

1. Customer A arrived before B and stands at the front. <!--3d row *A B-->
2. Append C at the rear without changing who is next. <!--3d row A B *C-->
3. Serve A first. B becomes the new front. <!--3d row +B C-->

## Second example

### A waiting line

4. A arrived before B. The next available worker must serve A first. <!--3d row *A B-->
5. C joins the back after A leaves. B keeps its place at the front. <!--3d row ~A *B C-->
6. B leaves before C even though C arrived more recently. This is arrival-order processing. <!--3d row ~A +B *C-->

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

Enqueue 1, 2 and 3, dequeue twice, then enqueue 4. Write the remaining service order.
