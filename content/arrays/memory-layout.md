# Arrays — Memory Layout

## Key idea

A fixed-width array stores consecutive elements at equal byte intervals.

## Worked example

1. Start at byte address 100. Each integer occupies four bytes. <!--3d row *100 104 108 112-->
2. Moving forward one slot adds four to the address. <!--3d row 100 *104 108 112-->
3. Index 2 starts at 100 + 2 × 4 = 108. No earlier value needs to be read. <!--3d row 100 104 +108 112-->

## Python example

```python
base, width, index = 100, 4, 2
print(base + index * width)  # 108
```

## Cost

O(1) address calculation.

## Practice

- Repeat the Memory Layout example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
