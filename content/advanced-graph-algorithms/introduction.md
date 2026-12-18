# Advanced Graph Algorithms — Introduction

## Key idea

Trace the first move and identify the rule behind it.

Dijkstra settles the closest unsettled vertex. Nonnegative weights ensure a later detour cannot improve a settled distance.

## Worked example

1. Start at A with distance zero. Edges AB, AC, BC, CD and BD weigh 1, 5, 2, 1 and 6 respectively. <!--3d directed *A B C D@01:1,02:5,12:2,23:1,13:6-->
2. Relax the edges from A. The tentative costs are B = 1 and C = 5. Choose B. <!--3d directed +A *B C D@01:1,02:5,12:2,23:1,13:6-->
3. Going through B lowers C to 1 + 2 = 3 and reaches D for 7. Settle C next. <!--3d directed +A +B *C D@01:1,02:5,12:2,23:1,13:6-->
4. Relax C–D to improve D from 7 to 3 + 1 = 4. <!--3d directed +A +B +C *D@01:1,02:5,12:2,23:1,13:6-->
5. The shortest path is A → B → C → D at total cost 4. <!--3d directed +A +B +C +D@01:1,12:2,23:1-->

## Python example

```python
from heapq import heappop, heappush
graph = {"A": {"B": 1, "C": 5}, "B": {"C": 2, "D": 6},
         "C": {"D": 1}, "D": {}}
dist, queue = {"A": 0}, [(0, "A")]
while queue:
    cost, u = heappop(queue)
    if cost != dist[u]:
        continue
    for v, weight in graph[u].items():
        candidate = cost + weight
        if candidate < dist.get(v, float("inf")):
            dist[v] = candidate
            heappush(queue, (candidate, v))
print(dist["D"])  # 4
```

## Cost

O((V + E) log V) time with a binary heap on a simple graph.

## What comes next

- Bellman Ford — Bellman–Ford repeatedly relaxes directed edges. A reachable negative cycle still improves a distance after V − 1 full passes.
- Floyd Warshall — Floyd–Warshall tries every vertex as an intermediate point between every pair of endpoints.
- Minimum Spanning Tree — A minimum spanning tree connects every vertex of a connected undirected graph with minimum total edge weight.
- Strongly Connected Components — A strongly connected component is a maximal group of vertices that can all reach one another in a directed graph.
- Bridges And Articulation Points — Removing a bridge increases the component count. An articulation point does the same when the vertex is removed.

## Practice

- Repeat the Dijkstra example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
