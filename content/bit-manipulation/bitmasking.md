# Bit manipulation — Bitmasking

## Key idea

A bitmask represents membership using one bit per item.

## Reasoning

Assign one bit to each possible member. Each mask uniquely describes a subset, including zero for the empty set. Testing a member requires an AND with its single-bit mask. For k possible items there are 2ᵏ masks.

## Worked example

1. Number four items from right to left starting at zero. <!--3d row 0 0 *0 0-->
2. Set bit 1 to include the second item. <!--3d row 0 0 +1 0-->
3. Set bit 3 as well. Binary 1010 represents the subset {1, 3}. <!--3d row +1 0 +1 0-->

## Second example

### Remove one member

4. Treat each bit as a membership flag. We want to remove item 1 and preserve all others. <!--3d row *1 0 *1 *1-->
5. Within four bits, put zero at index 1 and ones everywhere else. AND will preserve those other positions. <!--3d row 1 1 *0 1-->
6. The remaining subset is {0, 3}. Clearing the same bit again will leave this set unchanged. <!--3d row +1 0 ~0 +1-->

## Cost

O(1) membership test within a machine word.

## Practice

Represent the subset {0, 2, 4} as a five-bit mask, then remove item 2.
