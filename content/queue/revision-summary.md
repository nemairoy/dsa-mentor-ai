# Queue — Revision Summary

## Key idea

Reconstruct the example from memory. Compare your final answer with the last step.

Enqueue appends at the rear while leaving the front in place.

## Worked example

1. Insert 1 into an empty queue. Both ends point to it. <!--3d row *1-->
2. Add 2 behind 1. <!--3d row 1 *2-->
3. Add 3 at the rear. One is still first in line. <!--3d row 1 2 +3-->

## Python example

```python
from collections import deque
q = deque([1])
q.extend([2, 3])
print(list(q))  # [1, 2, 3]
```

## Cost

O(1) amortized time with a deque.

## Review the chapter

- A queue serves arrivals in first-in, first-out order.
- Enqueue appends at the rear while leaving the front in place.
- Dequeue removes the front item. A moving head avoids shifting the rest.
- The front identifies the next departure and the rear identifies the latest arrival.
- Circular queues wrap slot indices using the remainder after division by capacity.
- Two indices let an array queue advance its front and append at its next free position.
- A linked queue removes at the head and appends through a tail pointer.

## Practice

- Repeat the Enqueue example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
