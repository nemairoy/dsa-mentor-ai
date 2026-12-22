# Bit manipulation — Shifts

## Key idea

A left shift multiplies by two when no high bit is lost. Unsigned right shift divides by two and rounds down.

## Reasoning

For nonnegative integers without overflow, shifting left k places multiplies by 2ᵏ. Shifting right drops k low bits and gives the floor of division by 2ᵏ. Dropped bits cannot be reconstructed from the result alone.

## Worked example

1. Start with four-bit 0101, which represents 5. <!--3d row 0 *1 0 1-->
2. Shift left once and fill the low position with zero. The value is 10. <!--3d row *1 0 1 0-->
3. Shift right once to recover 5. <!--3d row 0 +1 0 +1-->

## Second example

### Drop a low bit

4. The low bit is one, so the input is odd. Watch what a right shift discards. <!--3d row 1 0 1 *1-->
5. The units bit falls off. For a nonnegative integer the result is division by two rounded down. <!--3d row *0 1 0 1-->
6. A left shift inserts zero. It cannot recover the discarded bit, so eleven becomes ten. <!--3d row +1 +0 +1 *0-->

## Cost

O(1) for a fixed-width word.

## Practice

Shift 13 right twice, then left twice. Which original bits were lost?
