# Union–find — Union

## Key idea

Union connects two different representatives, never arbitrary interior nodes.

## Reasoning

Union starts by finding both representatives. Link one root to the other only when they differ. Updating an arbitrary non-root could detach only part of a group and corrupt the partition.

## Worked example

1. Parent array [0, 0, 2, 2] describes two sets. Join items 1 and 3. <!--3d row *0 0 *2 2-->
2. Link root 2 to root 0. Item 3 still points to 2. <!--3d row +0 0 *0 2-->
3. Find on 3 reaches 0 and compresses the path. All items now share one representative. <!--3d row +0 +0 +0 +0-->

## Second example

### A redundant union

4. Entry i stores the parent of i. Try to merge 2 with 3 in this forest. <!--3d row *0 0 *2 2-->
5. The two indices already reach the same representative even though they are different elements. <!--3d row 0 0 *2 *2-->
6. Linking equal roots cannot join different groups. The parent array and component count stay unchanged. <!--3d row +0 +0 +2 +2-->

## Cost

O(α(n)) amortized time with rank and path compression.

## Practice

Starting with four singletons, perform union(0, 1), union(2, 3) and union(1, 3). Count the components after each.
