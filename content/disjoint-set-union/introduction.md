# Disjoint Set Union — Introduction

## Key idea

Trace the first move and identify the rule behind it.

Make-set starts each item in a separate component with itself as parent.

## Worked example

1. Set parent[0] to 0. <!--3d row *0 · · ·-->
2. Set the next two parents to their own indices. <!--3d row +0 *1 *2 ·-->
3. After the last assignment there are four independent sets. <!--3d row +0 +1 +2 +3-->

## Cost

O(n) initialization time and space.

## What comes next

- Find — Find follows parent links until a representative points to itself.
- Union — Union connects two different representatives, never arbitrary interior nodes.
- Path Compression — Path compression rewires visited nodes to the root found during a lookup.
- Union By Rank — Attach the lower-rank root under the higher-rank root. Equal ranks increase the winning rank by one.
- Cycle Detection — An undirected edge creates a cycle when its endpoints already share a representative.
- Kruskal Algorithm — Kruskal’s algorithm processes edges by increasing weight and accepts only those joining different components.

## Practice

- Repeat the Make Set example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
