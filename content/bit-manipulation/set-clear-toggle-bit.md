# Bit manipulation — Set, clear and toggle bits

## Key idea

A one-bit mask isolates the position to change while preserving other bits.

## Reasoning

A one-bit mask isolates a chosen position. OR with the mask sets it, AND with the inverted mask clears it, and XOR flips it. All other positions retain their original values.

## Worked example

1. Start with 1000. To change bit 1 counting from the right, use mask 0010. <!--3d row 1 0 *0 0-->
2. OR with 0010 sets the bit, producing 1010. <!--3d row 1 0 +1 0-->
3. AND with 1101 clears that bit, returning to 1000. <!--3d row 1 0 *0 0-->
4. XOR with 0010 toggles it back to one. <!--3d row 1 0 +1 0-->

## Second example

### Set twice or toggle twice

5. Count from the right starting at zero. Choose the bit with value four. <!--3d row 0 *0 0 1-->
6. OR sets this bit to one. Repeating the same set operation leaves the value at five. <!--3d row 0 +1 0 1-->
7. XOR reverses the current bit. A second toggle will restore the previous state. <!--3d row 0 *0 0 1-->
8. Two toggles cancel. Setting twice and toggling twice therefore have different effects on an initially clear bit. <!--3d row 0 +1 0 1-->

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

Starting from 0110, set bit 0, clear bit 2 and toggle bit 1. Record the result after each operation.
