# Graph — Interview Questions

## Key idea

Explain your choice aloud. What condition makes each move safe, and when would it fail?

Topological order places each prerequisite before its dependents. Remove vertices with zero incoming edges.

## Worked example

1. A must precede B and D. Both must precede C. Only A has no prerequisite. <!--3d directed *A B C D@01,03,12,32-->
2. Remove A and its outgoing edges. B and D are now ready. <!--3d directed +A *B C *D@12,32-->
3. After processing B and D, C has zero incoming edges. One order is A, B, D, C. <!--3d directed +A +B *C +D@-->

## Python example

```python
from collections import deque
graph = {"A": "BD", "B": "C", "C": "", "D": "C"}
degree = {node: 0 for node in graph}
for edges in graph.values():
    for v in edges:
        degree[v] += 1
q = deque(v for v in graph if not degree[v])
order = []
while q:
    u = q.popleft()
    order.append(u)
    for v in graph[u]:
        degree[v] -= 1
        if degree[v] == 0:
            q.append(v)
print(" ".join(order) if len(order) == len(graph) else "cycle")  # A B D C
```

## Cost

O(V + E) time and O(V) extra space.

## Interview prompts

- What would you check before applying Topological Sort?
- What changes if the input doubles?
- Which assumption would you test first?

## Practice

- Repeat the Topological Sort example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
