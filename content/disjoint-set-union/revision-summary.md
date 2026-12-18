# Disjoint Set Union — Revision Summary

## Key idea

Reconstruct the example from memory. Compare your final answer with the last step.

Find follows parent links until a representative points to itself.

## Worked example

1. Ask for the representative of 3. <!--3d chain *3 2 0-->
2. The parent is 2, which has parent 0. <!--3d chain 3 *2 0-->
3. Zero is its own parent. Return 0 as the representative. <!--3d chain 3 2 +0-->

## Cost

O(h) time along a parent chain of height h.

## Review the chapter

- Make-set starts each item in a separate component with itself as parent.
- Find follows parent links until a representative points to itself.
- Union connects two different representatives, never arbitrary interior nodes.
- Path compression rewires visited nodes to the root found during a lookup.
- Attach the lower-rank root under the higher-rank root. Equal ranks increase the winning rank by one.
- An undirected edge creates a cycle when its endpoints already share a representative.
- Kruskal’s algorithm processes edges by increasing weight and accepts only those joining different components.

## Practice

- Repeat the Find example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
