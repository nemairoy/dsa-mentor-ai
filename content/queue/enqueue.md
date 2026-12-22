# Queues — Enqueue

## Key idea

Enqueue appends at the rear while leaving the front in place.

## Reasoning

An enqueue attaches an item at the rear. In an empty linked queue, this first arrival also establishes the front. For later arrivals the front stays fixed until a removal.

## Worked example

1. Insert 1 into an empty queue. Both ends point to it. <!--3d row *1-->
2. Add 2 behind 1. <!--3d row 1 *2-->
3. Add 3 at the rear. One is still first in line. <!--3d row 1 2 +3-->

## Second example

### Enqueue after removal

4. The next operation should append C without disturbing B. <!--3d row *A B ·-->
5. The empty slot before B is outside the active interval. The next free slot after B is 2. <!--3d row ~· +B *·-->
6. Write C at the rear and increase the count. B remains the next item to leave. <!--3d row ~· +B +C-->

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

Enqueue three letters into an empty queue and record both endpoint values after each insertion.
