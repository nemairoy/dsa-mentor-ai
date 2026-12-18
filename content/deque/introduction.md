# Deque — Introduction

## Key idea

Trace the first move and identify the rule behind it.

A deque permits insertions and removals at both ends.

## Worked example

1. Start with B at the front and C at the back. <!--3d row *B C-->
2. Insert A at the front. <!--3d row *A B C-->
3. Insert D at the back. <!--3d row A B C *D-->
4. Removing both outer items restores the original deque. <!--3d row +B +C-->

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

## What comes next

- Push Front — Push-front moves the head backward before writing.
- Push Back — Push-back extends the deque at its rear.
- Pop Front — Pop-front returns the oldest item when insertions happen at the back.
- Pop Back — Pop-back removes the rear without moving the other items.
- Sliding Window Maximum — Keep candidate indices in decreasing value order. The front gives the maximum and expired indices leave from the front.

## Practice

- Repeat the Double Ended Model example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
