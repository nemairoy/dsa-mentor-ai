# Graph — DFS

## Key idea

Depth-first search follows one branch until no unvisited neighbor remains, then returns to the nearest unfinished branch.

## Worked example

1. Enter A. Use alphabetical neighbor order. <!--3d graph *A B C D E@01,04,12,43-->
2. Follow B before E. Remember where to resume at A. <!--3d graph +A *B C D E@01,04,12,43-->
3. Descend to C. Its only neighbor B is already visited. <!--3d graph +A +B *C D E@01,04,12,43-->
4. Return through B to A. The E branch is still unexplored. <!--3d graph *A +B +C D E@01,04,12,43-->
5. Follow A to E, then inspect its unvisited neighbor D. <!--3d graph +A +B +C D *E@01,04,12,43-->
6. Visit D and unwind. The discovery order is A, B, C, E, D. <!--3d graph +A +B +C +D +E@01,04,12,43-->

## Python example

```python
graph = {"A": "BE", "B": "AC", "C": "B", "D": "E", "E": "AD"}
seen, order = set(), []
def visit(node):
    seen.add(node)
    order.append(node)
    for child in graph[node]:
        if child not in seen:
            visit(child)
visit("A")
print(" ".join(order))  # A B C E D
```

## Cost

O(V + E) time and O(V) space for visited vertices and calls.

## Practice

- Repeat the DFS example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
