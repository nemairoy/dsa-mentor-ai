# Union–find — Kruskal’s algorithm

## Key idea

Kruskal’s algorithm processes edges by increasing weight and accepts only those joining different components.

## Reasoning

Process edges from lightest to heaviest. Accept an edge only when its endpoints are in different components. This joins two groups without a cycle. A connected graph is complete after V − 1 accepted edges.

## Worked example

1. Accept A–B with weight 1. <!--3d graph *A *B C D@01:1-->
2. Accept B–C with weight 2. <!--3d graph A *B *C D@01:1,12:2-->
3. Skip A–C with weight 3 because A and C already share a set. <!--3d graph *A B *C D@01:1,12:2-->
4. Accept C–D with weight 4. Three edges span four nodes at total cost 7. <!--3d graph +A +B +C +D@01:1,12:2,23:4-->

## Second example

### Skip a cheap cycle

5. Start with four separate components. The lightest edge joins two different roots. <!--3d graph *A *B C D@01:1,12:2,02:3,23:4-->
6. Add B–C. Now A, B and C share a representative. <!--3d graph +A *B *C D@01:1,12:2,02:3,23:4-->
7. The weight-three edge A–C would close a triangle. Skip it even though it is cheaper than the remaining edge. <!--3d graph *A +B *C D@01:1,12:2,02:3,23:4-->
8. Choose C–D. Three accepted edges now connect all four vertices without a cycle. <!--3d graph +A +B +C +D@01:1,12:2,23:4-->

## Cost

O(E log E) time dominated by sorting.

## Practice

For a triangle with weights 2, 3 and 7, trace the accepted edges and count the remaining components.
