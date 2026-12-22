# Bit manipulation — Binary Representation

## Key idea

Binary place values double from right to left.

## Reasoning

Each binary position contributes its digit multiplied by a power of two. Start with weight one at the rightmost position and double the weight moving left. Leading zeros add nothing to the value.

## Worked example

1. The leftmost 1 in 1010 contributes 8. <!--3d row *1 0 1 0-->
2. The next set bit contributes 2. <!--3d row +1 ~0 *1 0-->
3. Zero bits contribute nothing. The value is 8 + 2 = 10. <!--3d row +1 ~0 +1 ~0-->

## Second example

### Read a single bit

4. Decode 1011 from left to right. The first set bit contributes eight. <!--3d row *1 0 1 1-->
5. The fours place is empty. The next set bit adds two. <!--3d row +1 ~0 *1 1-->
6. The last bit contributes one. Adding all the place values gives eleven. <!--3d row +1 ~0 +1 +1-->

## Cost

O(log n) digits for a positive integer.

## Practice

Convert 11001₂ to decimal and list the weights of its set bits.
