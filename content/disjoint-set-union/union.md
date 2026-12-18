# Disjoint Set Union — Union

## Key idea

Union connects two different representatives, never arbitrary interior nodes.

## Worked example

1. Parent array [0, 0, 2, 2] describes two sets. Join items 1 and 3. <!--3d row *0 0 *2 2-->
2. Link root 2 to root 0. Item 3 still points to 2. <!--3d row +0 0 *0 2-->
3. Find on 3 reaches 0 and compresses the path. All items now share one representative. <!--3d row +0 +0 +0 +0-->

## Cost

O(α(n)) amortized time with rank and path compression.

## Practice

- Repeat the Union example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
