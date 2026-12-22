# Graph traversal — Topological sort

## Key idea

Topological order places each prerequisite before its dependents. Remove vertices with zero incoming edges.

## Reasoning

Indegree counts unfinished prerequisites. Only vertices with zero indegree may enter the ready queue. Removing a vertex decreases the counts of its dependents. If work remains when the queue empties, a directed cycle blocks completion.

## Worked example

1. A must precede B and D. Both must precede C. Only A has no prerequisite. <!--3d directed *A B C D@01,03,12,32-->
2. Remove A and its outgoing edges. B and D are now ready. <!--3d directed +A *B C *D@12,32-->
3. After processing B and D, C has zero incoming edges. One order is A, B, D, C. <!--3d directed +A +B *C +D@-->

## Second example

### A dependency cycle

4. Only A has no prerequisite. B depends on both A and D. <!--3d directed *A B C D@01,12,23,31-->
5. Completing A removes one prerequisite of B. D still blocks B, so no new vertex becomes ready. <!--3d directed +A *B C D@01,12,23,31-->
6. The queue is empty while B, C and D remain. Their directed cycle prevents any valid topological order. <!--3d directed +A *B *C *D@01,12,23,31-->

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

## Practice

For edges A → C, B → C and C → D, list two valid orders. Test what changes if D points to B.
