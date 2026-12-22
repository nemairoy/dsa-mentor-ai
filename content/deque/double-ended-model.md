# Double-ended queues — Operations at both ends

## Key idea

A deque permits insertions and removals at both ends.

## Reasoning

Treat the deque as one ordered sequence with two accessible endpoints. Adding or removing at one end preserves the relative order of all other items. With one remaining element both ends identify the same value.

## Worked example

1. Start with B at the front and C at the back. <!--3d row *B C-->
2. Insert A at the front. <!--3d row *A B C-->
3. Insert D at the back. <!--3d row A B C *D-->
4. Removing both outer items restores the original deque. <!--3d row +B +C-->

## Second example

### Schedule urgent work

5. Two ordinary tasks wait in a double-ended queue. <!--3d row *B C-->
6. Add A before B without disturbing the order of the two existing tasks. <!--3d row *A B C-->
7. Cancel the newest ordinary task. A and B remain available at the front in that order. <!--3d row +A B ~C-->

## Python example

```python
from collections import deque
q = deque("BC")
q.appendleft("A")
q.append("D")
q.popleft()
q.pop()
print(list(q))  # ['B', 'C']
```

## Cost

O(1) amortized time at either end.

## Practice

Start with [B, C], add A to the front and D to the back, then remove twice from the rear.
