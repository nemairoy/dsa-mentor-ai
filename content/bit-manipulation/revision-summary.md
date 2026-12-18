# Bit Manipulation — Revision Summary

## Key idea

Reconstruct the example from memory. Compare your final answer with the last step.

AND requires both bits, OR requires either bit and XOR requires different bits.

## Worked example

1. Combine 1100 and 1010. AND retains only their shared high bit, producing 1000. <!--3d row *1 *0 0 0-->
2. OR keeps every occupied position, producing 1110. <!--3d row *1 *1 *1 0-->
3. XOR cancels the shared bit and keeps the two differing positions, producing 0110. <!--3d row ~0 +1 +1 ~0-->

## Python example

```python
a, b = 0b1100, 0b1010
print(a & b, a | b, a ^ b)  # 8 14 6
```

## Cost

O(1) per fixed-width word.

## Review the chapter

- Binary place values double from right to left.
- AND requires both bits, OR requires either bit and XOR requires different bits.
- A left shift multiplies by two when no high bit is lost. Unsigned right shift divides by two and rounds down.
- A one-bit mask isolates the position to change while preserving other bits.
- A positive power of two contains exactly one set bit.
- A bitmask represents membership using one bit per item.

## Practice

- Repeat the And Or Xor example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
