# Graph — BFS

## Key idea

Breadth-first search uses a FIFO queue. Mark vertices when enqueuing to avoid adding the same vertex twice.

## Worked example

1. Start with A in the queue. Visit adjacent letters alphabetically. <!--3d graph *A B C D E@01,04,12,43-->
2. Remove A. Enqueue B and E, both one edge away. <!--3d graph +A *B C D *E@01,04,12,43-->
3. Process B and enqueue C behind E. The queue is [E, C]. <!--3d graph +A +B *C D E@01,04,12,43-->
4. Process E and append D. C was discovered first, so it remains at the front. <!--3d graph +A +B C *D +E@01,04,12,43-->
5. Visit C. Its only neighbor B is already marked. <!--3d graph +A +B +C D +E@01,04,12,43-->
6. Visit D. The queue is empty. The order is A, B, E, C, D. <!--3d graph +A +B +C +D +E@01,04,12,43-->

## Python example

```python
from collections import deque
graph = {"A": "BE", "B": "AC", "C": "B", "D": "E", "E": "AD"}
seen, order, queue = {"A"}, [], deque(["A"])
while queue:
    node = queue.popleft()
    order.append(node)
    for child in graph[node]:
        if child not in seen:
            seen.add(child)
            queue.append(child)
print(" ".join(order))  # A B E C D
```

## Cost

O(V + E) time and O(V) extra space.

## Practice

- Repeat the BFS example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
