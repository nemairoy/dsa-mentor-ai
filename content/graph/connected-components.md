# Graph — Connected Components

## Key idea

Each traversal from a previously unseen vertex identifies one connected component of an undirected graph.

## Worked example

1. Start a traversal from A. <!--3d graph *A B C D E@01,12,34-->
2. Only B and C are reachable from A. That completes component one. <!--3d graph +A +B +C D E@01,12,34-->
3. Start again at D and reach E. Two traversals cover all vertices, so there are two components. <!--3d graph +A +B +C *D *E@01,12,34-->

## Cost

O(V + E) time and O(V) extra space.

## Practice

- Repeat the Connected Components example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
