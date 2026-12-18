# Advanced Graph Algorithms — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

Removing a bridge increases the component count. An articulation point does the same when the vertex is removed.

## Worked example

1. Triangle ABC has a single connection C–D to a leaf. <!--3d graph A B *C *D@01,12,20,23-->
2. Removing C–D isolates D, so this edge is a bridge. <!--3d graph +A +B +C ~D@01,12,20-->
3. Removing C also separates D from A and B. C is an articulation point. <!--3d graph +A +B ~C +D@01-->

## Cost

O(V + E) time with DFS discovery times and low links.

## Practice

- Repeat the Bridges And Articulation Points example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
