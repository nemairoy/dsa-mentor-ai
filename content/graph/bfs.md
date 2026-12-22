# Graph traversal — Breadth-first search (BFS)

## Key idea

Breadth-first search uses a FIFO queue. Mark vertices when enqueuing to avoid adding the same vertex twice.

## Reasoning

Process the queue from the front and append new neighbors to the back. Mark each vertex upon discovery so different parents cannot enqueue it twice. In an unweighted graph the first discovery also gives the shortest distance from the start.

## Worked example

1. Start with A in the queue. Visit adjacent letters alphabetically. <!--3d graph *A B C D E@01,04,12,43-->
2. Remove A. Enqueue B and E, both one edge away. <!--3d graph +A *B C D *E@01,04,12,43-->
3. Process B and enqueue C behind E. The queue is [E, C]. <!--3d graph +A +B *C D E@01,04,12,43-->
4. Process E and append D. C was discovered first, so it remains at the front. <!--3d graph +A +B C *D +E@01,04,12,43-->
5. Visit C. Its only neighbor B is already marked. <!--3d graph +A +B +C D +E@01,04,12,43-->
6. Visit D. The queue is empty. The order is A, B, E, C, D. <!--3d graph +A +B +C +D +E@01,04,12,43-->

## Second example

### A shared neighbor

7. Both branches can reach C. Mark vertices when they enter the queue to prevent duplicate work. <!--3d graph *A B C D@01,03,12,32-->
8. Process A and insert B before D in alphabetical order. Mark both discovered. <!--3d graph +A *B C *D@01,03,12,32-->
9. B reaches C first. Append C behind D and record B as its parent. <!--3d graph +A +B *C D@01,03,12,32-->
10. D also leads to C. Its discovery mark prevents a second enqueue, even though C is still waiting. <!--3d graph +A +B *C +D@01,03,12,32-->
11. Remove C once. Both vertices one edge from A were processed before any vertex two edges away. <!--3d graph +A +B +C +D@01,03,12,32-->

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

Trace BFS on a square beginning at A. Give an alphabetical neighbor order and mark the first parent of each vertex.
