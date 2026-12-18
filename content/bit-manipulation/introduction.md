# Bit Manipulation — Introduction

## Key idea

Trace the first move and identify the rule behind it.

Binary place values double from right to left.

## Worked example

1. The leftmost 1 in 1010 contributes 8. <!--3d row *1 0 1 0-->
2. The next set bit contributes 2. <!--3d row +1 ~0 *1 0-->
3. Zero bits contribute nothing. The value is 8 + 2 = 10. <!--3d row +1 ~0 +1 ~0-->

## Cost

O(log n) digits for a positive integer.

## What comes next

- And Or Xor — AND requires both bits, OR requires either bit and XOR requires different bits.
- Shifts — A left shift multiplies by two when no high bit is lost. Unsigned right shift divides by two and rounds down.
- Set Clear Toggle Bit — A one-bit mask isolates the position to change while preserving other bits.
- Check Power Of Two — A positive power of two contains exactly one set bit.
- Bitmasking — A bitmask represents membership using one bit per item.

## Practice

- Repeat the Binary Representation example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
