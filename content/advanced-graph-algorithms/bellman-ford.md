# Weighted graphs — Bellman–Ford

## Key idea

Bellman–Ford repeatedly relaxes directed edges. A reachable negative cycle still improves a distance after V − 1 full passes.

## Reasoning

Each full pass relaxes every edge from a reachable source. Without a reachable negative cycle, a shortest simple path uses at most V − 1 edges. A further strict improvement proves that some reachable cycle lowers the cost repeatedly.

## Worked example

1. Start at A. Directed edges A → B, A → C and B → C weigh 4, 5 and −2. <!--3d directed *A B C@01:4,02:5,12:-2-->
2. After processing edges from A the costs are B = 4 and C = 5. <!--3d directed +A *B *C@01:4,02:5,12:-2-->
3. Relax B → C to obtain 4 − 2 = 2. A pass with no improvement confirms the result. <!--3d directed +A +B +C@01:4,12:-2-->

## Second example

### An improving cycle

4. Use A as the source and scan A–B, B–C and C–B in that order. B is reachable. <!--3d directed *A B C@01:2,12:-3,21:1-->
5. Going from B to C saves three, while returning costs one. Each lap lowers the total by two. <!--3d directed +A *B *C@01:2,12:-3,21:1-->
6. The second pass still improves both vertices. With three vertices this completes the usual relaxation phase. <!--3d directed +A *B *C@01:2,12:-3,21:1-->
7. Another improvement proves a reachable negative cycle. B and C have no finite shortest distance. <!--3d directed +A ~B ~C@01:2,12:-3,21:1-->

## Python example

```python
edges = [("A", "B", 4), ("A", "C", 5), ("B", "C", -2)]
dist = {"A": 0, "B": float("inf"), "C": float("inf")}
for _ in range(len(dist) - 1):
    for u, v, w in edges:
        dist[v] = min(dist[v], dist[u] + w)
if any(dist[u] + w < dist[v] for u, v, w in edges):
    raise ValueError("Reachable negative cycle")
print(dist["C"])  # 2
```

## Cost

O(VE) time and O(V) extra space.

## Practice

Add edges A → B of weight 3 and B → C of weight −1. Compare the number of passes needed under both edge orders.
