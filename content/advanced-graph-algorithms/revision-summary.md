# Advanced Graph Algorithms — Revision Summary

## Key idea

Reconstruct the example from memory. Compare your final answer with the last step.

Bellman–Ford repeatedly relaxes directed edges. A reachable negative cycle still improves a distance after V − 1 full passes.

## Worked example

1. Start at A. Directed edges A → B, A → C and B → C weigh 4, 5 and −2. <!--3d directed *A B C@01:4,02:5,12:-2-->
2. After processing edges from A the costs are B = 4 and C = 5. <!--3d directed +A *B *C@01:4,02:5,12:-2-->
3. Relax B → C to obtain 4 − 2 = 2. A pass with no improvement confirms the result. <!--3d directed +A +B +C@01:4,12:-2-->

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

## Review the chapter

- Dijkstra settles the closest unsettled vertex. Nonnegative weights ensure a later detour cannot improve a settled distance.
- Bellman–Ford repeatedly relaxes directed edges. A reachable negative cycle still improves a distance after V − 1 full passes.
- Floyd–Warshall tries every vertex as an intermediate point between every pair of endpoints.
- A minimum spanning tree connects every vertex of a connected undirected graph with minimum total edge weight.
- A strongly connected component is a maximal group of vertices that can all reach one another in a directed graph.
- Removing a bridge increases the component count. An articulation point does the same when the vertex is removed.

## Practice

- Repeat the Bellman Ford example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
