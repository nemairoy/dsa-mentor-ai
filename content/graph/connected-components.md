# Graph traversal — Connected Components

## Key idea

Each traversal from a previously unseen vertex identifies one connected component of an undirected graph.

## Reasoning

One traversal from an unvisited vertex reaches precisely its undirected component. Repeating from each remaining unvisited vertex counts the components without double-counting their members. An isolated vertex still adds one.

## Worked example

1. Start a traversal from A. <!--3d graph *A B C D E@01,12,34-->
2. Only B and C are reachable from A. That completes component one. <!--3d graph +A +B +C D E@01,12,34-->
3. Start again at D and reach E. Two traversals cover all vertices, so there are two components. <!--3d graph +A +B +C *D *E@01,12,34-->

## Second example

### Count a singleton

4. Start at A and follow every reachable edge before counting another starting point. <!--3d graph *A B C D@01,12-->
5. A, B and C belong together. A scan over all vertices still finds D unvisited. <!--3d graph +A +B +C D@01,12-->
6. Starting from D visits only itself. A singleton with no edges is a connected component. <!--3d graph +A +B +C *D@01,12-->

## Cost

O(V + E) time and O(V) extra space.

## Practice

Begin with six isolated vertices and add edges AB, BC and DE. Count components after each addition.
