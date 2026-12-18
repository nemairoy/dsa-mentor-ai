# Bit Manipulation — Shifts

## Key idea

A left shift multiplies by two when no high bit is lost. Unsigned right shift divides by two and rounds down.

## Worked example

1. Start with four-bit 0101, which represents 5. <!--3d row 0 *1 0 1-->
2. Shift left once and fill the low position with zero. The value is 10. <!--3d row *1 0 1 0-->
3. Shift right once to recover 5. <!--3d row 0 +1 0 +1-->

## Cost

O(1) for a fixed-width word.

## Practice

- Repeat the Shifts example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
