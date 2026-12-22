# Union–find — Find

## Key idea

Find follows parent links until a representative points to itself.

## Reasoning

The representative is a node that points to itself. Following parent links reaches that root for every member of the same set. Two members are connected exactly when their representatives agree.

## Worked example

1. Ask for the representative of 3. <!--3d chain *3 2 0-->
2. The parent is 2, which has parent 0. <!--3d chain 3 *2 0-->
3. Zero is its own parent. Return 0 as the representative. <!--3d chain 3 2 +0-->

## Second example

### Find an existing root

4. A member points to 2. Continue because it has not yet reached a self-parent. <!--3d chain *5 2 1-->
5. The next parent is 1. Check its link to decide whether to stop. <!--3d chain 5 *2 1-->
6. One points to itself. Starting a second query at 1 returns immediately without following another link. <!--3d chain 5 2 +1-->

## Cost

O(h) time along a parent chain of height h.

## Practice

For parent array [0, 0, 1, 2], trace find(3) and count the links.
