# Bit Manipulation — Binary Representation

## Key idea

Binary place values double from right to left.

## Worked example

1. The leftmost 1 in 1010 contributes 8. <!--3d row *1 0 1 0-->
2. The next set bit contributes 2. <!--3d row +1 ~0 *1 0-->
3. Zero bits contribute nothing. The value is 8 + 2 = 10. <!--3d row +1 ~0 +1 ~0-->

## Cost

O(log n) digits for a positive integer.

## Practice

- Repeat the Binary Representation example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
