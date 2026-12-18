# Advanced Graph Algorithms — Interview Questions

## Key idea

Explain your choice aloud. What condition makes each move safe, and when would it fail?

A strongly connected component is a maximal group of vertices that can all reach one another in a directed graph.

## Worked example

1. A and B have edges in both directions, as do C and D. Only B → C crosses the groups. <!--3d directed *A *B C D@01,10,12,23,32-->
2. Starting at A reaches D, but D cannot return across the middle edge. <!--3d directed +A +B *C *D@01,10,12,23,32-->
3. Group {A, B} and {C, D} separately. Contracting the groups leaves one directed edge. <!--3d directed +AB +CD@01-->

## Cost

O(V + E) time and space with Kosaraju’s algorithm.

## Interview prompts

- What would you check before applying Strongly Connected Components?
- What changes if the input doubles?
- Which assumption would you test first?

## Practice

- Repeat the Strongly Connected Components example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
