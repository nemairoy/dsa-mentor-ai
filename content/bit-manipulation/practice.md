# Bit Manipulation — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

A bitmask represents membership using one bit per item.

## Worked example

1. Number four items from right to left starting at zero. <!--3d row 0 0 *0 0-->
2. Set bit 1 to include the second item. <!--3d row 0 0 +1 0-->
3. Set bit 3 as well. Binary 1010 represents the subset {1, 3}. <!--3d row +1 0 +1 0-->

## Cost

O(1) membership test within a machine word.

## Practice

- Repeat the Bitmasking example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
