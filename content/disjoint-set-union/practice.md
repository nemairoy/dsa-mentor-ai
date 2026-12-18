# Disjoint Set Union — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

Kruskal’s algorithm processes edges by increasing weight and accepts only those joining different components.

## Worked example

1. Accept A–B with weight 1. <!--3d graph *A *B C D@01:1-->
2. Accept B–C with weight 2. <!--3d graph A *B *C D@01:1,12:2-->
3. Skip A–C with weight 3 because A and C already share a set. <!--3d graph *A B *C D@01:1,12:2-->
4. Accept C–D with weight 4. Three edges span four nodes at total cost 7. <!--3d graph +A +B +C +D@01:1,12:2,23:4-->

## Cost

O(E log E) time dominated by sorting.

## Practice

- Repeat the Kruskal Algorithm example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
