# Bit manipulation — AND, OR and XOR

## Key idea

AND requires both bits, OR requires either bit and XOR requires different bits.

## Reasoning

Work one column at a time. AND selects bits set in both inputs, OR selects bits present in either input, and XOR selects positions where the inputs differ. Combining the column results gives the output word.

## Worked example

1. Combine 1100 and 1010. AND retains only their shared high bit, producing 1000. <!--3d row *1 *0 0 0-->
2. OR keeps every occupied position, producing 1110. <!--3d row *1 *1 *1 0-->
3. XOR cancels the shared bit and keeps the two differing positions, producing 0110. <!--3d row ~0 +1 +1 ~0-->

## Second example

### XOR cancels a pair

4. Combine 5, 3 and 5 with XOR. Begin with the first value in the accumulator. <!--3d row *1 *0 *1-->
5. Each differing bit becomes one. The accumulator now represents six. <!--3d row 1 *1 *0-->
6. The two copies of five cancel. The surviving bit pattern represents the unpaired value three. <!--3d row +0 +1 +1-->

## Python example

```python
a, b = 0b1100, 0b1010
print(a & b, a | b, a ^ b)  # 8 14 6
```

## Cost

O(1) per fixed-width word.

## Practice

Calculate AND, OR and XOR for 1100 and 0101. Mark the columns that differ.
