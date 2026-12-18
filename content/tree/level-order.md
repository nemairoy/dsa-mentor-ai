# Tree Fundamentals — Level Order

## Key idea

A FIFO queue visits all nodes of one depth before the next.

## Worked example

1. Remove A from the queue and enqueue B then C. <!--3d tree *A B C D E-->
2. Processing B adds D and E behind C. Finish C before either child. <!--3d tree +A *B *C D E-->
3. Visit D then E. The levels are [A], [B, C] and [D, E]. <!--3d tree +A +B +C +D +E-->

## Cost

O(n) time and O(w) queue space for maximum width w.

## Practice

- Repeat the Level Order example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
