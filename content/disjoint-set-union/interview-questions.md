# Disjoint Set Union — Interview Questions

## Key idea

Explain your choice aloud. What condition makes each move safe, and when would it fail?

An undirected edge creates a cycle when its endpoints already share a representative.

## Worked example

1. Join A and B because their representatives differ. <!--3d graph *A *B C@-->
2. Join B and C. Now all three share one root. <!--3d graph A *B *C@01-->
3. The proposed C–A edge joins vertices already connected by a path. It closes a cycle. <!--3d graph +A +B +C@01,12,20-->

## Cost

O(E α(V)) amortized time after initialization.

## Interview prompts

- What would you check before applying Cycle Detection?
- What changes if the input doubles?
- Which assumption would you test first?

## Practice

- Repeat the Cycle Detection example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
