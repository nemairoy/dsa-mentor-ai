# Graph — Revision Summary

## Key idea

Reconstruct the example from memory. Compare your final answer with the last step.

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

## Review the chapter

- An adjacency list keeps only the neighbors of each vertex. These edges are undirected.
- Breadth-first search uses a FIFO queue. Mark vertices when enqueuing to avoid adding the same vertex twice.
- Depth-first search follows one branch until no unvisited neighbor remains, then returns to the nearest unfinished branch.
- Each traversal from a previously unseen vertex identifies one connected component of an undirected graph.
- In a simple undirected graph, a DFS edge to a visited vertex other than the parent reveals a cycle.
- Topological order places each prerequisite before its dependents. Remove vertices with zero incoming edges.
- BFS discovers shortest paths in an unweighted graph because its queue processes vertices in distance order.

## Practice

- Repeat the BFS example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
