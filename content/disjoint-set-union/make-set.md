# Disjoint Set Union — Make Set

## Key idea

Make-set starts each item in a separate component with itself as parent.

## Worked example

1. Set parent[0] to 0. <!--3d row *0 · · ·-->
2. Set the next two parents to their own indices. <!--3d row +0 *1 *2 ·-->
3. After the last assignment there are four independent sets. <!--3d row +0 +1 +2 +3-->

## Cost

O(n) initialization time and space.

## Practice

- Repeat the Make Set example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
