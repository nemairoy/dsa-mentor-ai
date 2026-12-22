# Weighted graphs — Dijkstra’s algorithm

## Key idea

Dijkstra settles the closest unsettled vertex. Nonnegative weights ensure a later detour cannot improve a settled distance.

## Reasoning

Always settle the vertex with the smallest tentative distance. With nonnegative weights, going through any more expensive unsettled vertex cannot produce a cheaper route back. Relax outgoing edges and update the parent whenever a path improves.

## Worked example

1. Start at A with distance zero. Edges AB, AC, BC, CD and BD weigh 1, 5, 2, 1 and 6 respectively. <!--3d directed *A B C D@01:1,02:5,12:2,23:1,13:6-->
2. Relax the edges from A. The tentative costs are B = 1 and C = 5. Choose B. <!--3d directed +A *B C D@01:1,02:5,12:2,23:1,13:6-->
3. Going through B lowers C to 1 + 2 = 3 and reaches D for 7. Settle C next. <!--3d directed +A +B *C D@01:1,02:5,12:2,23:1,13:6-->
4. Relax C–D to improve D from 7 to 3 + 1 = 4. <!--3d directed +A +B +C *D@01:1,02:5,12:2,23:1,13:6-->
5. The shortest path is A → B → C → D at total cost 4. <!--3d directed +A +B +C +D@01:1,12:2,23:1-->

## Second example

### A cheaper detour

6. The direct edge to B looks expensive. Record it as tentative while C is the cheapest unsettled vertex. <!--3d directed *A B C D@01:8,02:2,21:1,13:2,23:9-->
7. Settle C and replace B’s distance with three. The route from C to D gives a first estimate of eleven. <!--3d directed +A B *C D@01:8,02:2,21:1,13:2,23:9-->
8. B now has the smallest tentative distance. Its outgoing edge reaches D six units more cheaply. <!--3d directed +A *B +C D@01:8,02:2,21:1,13:2,23:9-->
9. Settle D. The three-edge detour beats both two-edge alternatives because the weights govern the cost. <!--3d directed +A +B +C +D@02:2,21:1,13:2-->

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

## Practice

Use A → B of weight 6, A → C of weight 2 and C → B of weight 1. Track B’s estimate after each relaxation.
