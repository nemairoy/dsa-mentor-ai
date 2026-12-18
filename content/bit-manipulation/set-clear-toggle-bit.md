# Bit Manipulation — Set Clear Toggle Bit

## Key idea

A one-bit mask isolates the position to change while preserving other bits.

## Worked example

1. Start with 1000. To change bit 1 counting from the right, use mask 0010. <!--3d row 1 0 *0 0-->
2. OR with 0010 sets the bit, producing 1010. <!--3d row 1 0 +1 0-->
3. AND with 1101 clears that bit, returning to 1000. <!--3d row 1 0 *0 0-->
4. XOR with 0010 toggles it back to one. <!--3d row 1 0 +1 0-->

## Python example

```python
x, mask = 8, 1 << 1
x |= mask
x &= ~mask
x ^= mask
print(bin(x))  # 0b1010
```

## Cost

O(1) for a fixed-width word.

## Practice

- Repeat the Set Clear Toggle Bit example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
