# Disjoint Set Union — Find

## Key idea

Find follows parent links until a representative points to itself.

## Worked example

1. Ask for the representative of 3. <!--3d chain *3 2 0-->
2. The parent is 2, which has parent 0. <!--3d chain 3 *2 0-->
3. Zero is its own parent. Return 0 as the representative. <!--3d chain 3 2 +0-->

## Cost

O(h) time along a parent chain of height h.

## Practice

- Repeat the Find example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
