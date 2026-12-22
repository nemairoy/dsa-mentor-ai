# Queues — Dequeue

## Key idea

Dequeue removes the front item. A moving head avoids shifting the rest.

## Reasoning

Read the front item before moving the front reference. When the count falls to zero, ensure the next enqueue can initialize the empty queue correctly. Leaving a stale rear can make the next arrival unreachable.

## Worked example

1. Read 10 at the front. <!--3d row *10 20 30 40-->
2. Return 10 and advance the head to 20. <!--3d row ~· *20 30 40-->
3. Another dequeue returns 20. The remaining queue begins with 30. <!--3d row ~· ~· +30 40-->

## Second example

### Drain a queue

4. A leaves before B because it arrived first. <!--3d row *A B-->
5. Both ends now refer to B. Removing it makes the queue empty. <!--3d row ~· *B-->
6. No valid front remains. A further dequeue must detect the empty state before reading. <!--3d row ~· ~·-->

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

Remove the only job, then enqueue another. What should front and rear contain?
