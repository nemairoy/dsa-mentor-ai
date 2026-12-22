# Graph traversal — Depth-first search (DFS)

## Key idea

Depth-first search follows one branch until no unvisited neighbor remains, then returns to the nearest unfinished branch.

## Reasoning

Depth-first search commits to one unvisited neighbor and returns when that branch runs out of choices. A call stack remembers exactly where to resume. Mark a vertex before exploring its neighbors so cycles cannot recurse forever.

## Worked example

1. Enter A. Use alphabetical neighbor order. <!--3d graph *A B C D E@01,04,12,43-->
2. Follow B before E. Remember where to resume at A. <!--3d graph +A *B C D E@01,04,12,43-->
3. Descend to C. Its only neighbor B is already visited. <!--3d graph +A +B *C D E@01,04,12,43-->
4. Return through B to A. The E branch is still unexplored. <!--3d graph *A +B +C D E@01,04,12,43-->
5. Follow A to E, then inspect its unvisited neighbor D. <!--3d graph +A +B +C D *E@01,04,12,43-->
6. Visit D and unwind. The discovery order is A, B, C, E, D. <!--3d graph +A +B +C +D +E@01,04,12,43-->

## Second example

### Return to a fork

7. Visit neighbors in alphabetical order. Save A while exploring its first branch. <!--3d graph *A B C D@01,03,12-->
8. B has an unvisited neighbor C. Go deeper before returning to D at the original fork. <!--3d graph A *B C D@01,03,12-->
9. C leads only to B, which is already visited. Return to B and then to A. <!--3d graph A B *C D@01,03,12-->
10. The pending call for A retains its remaining neighbor. Choose D next. <!--3d graph *A +B +C D@01,03,12-->
11. D has no new neighbor. Return through A and empty the call stack. <!--3d graph +A +B +C +D@01,03,12-->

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

Trace the visit order and the return order for edges A–B, A–C and B–D, visiting B before C.
