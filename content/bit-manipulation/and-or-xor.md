# Bit Manipulation — And Or Xor

## Key idea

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

## Practice

- Repeat the And Or Xor example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
