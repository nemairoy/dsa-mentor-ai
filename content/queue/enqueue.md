# Queue — Enqueue

## Key idea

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

## Practice

- Repeat the Enqueue example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
