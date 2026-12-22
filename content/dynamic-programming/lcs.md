# Dynamic programming — Longest common subsequence (LCS)

## Key idea

Longest common subsequence preserves order but permits gaps. Matching characters extend a diagonal result.

## Reasoning

Let a cell represent the longest common subsequence of two prefixes. Equal last characters extend the diagonal answer by one. For a mismatch, take the larger answer from dropping either final character. Gaps are allowed.

## Worked example

1. Compare ABCD with ACD. A matches the first character. <!--3d row *A B C D-->
2. Skip B. Matching C extends the common subsequence to AC. <!--3d row +A ~B *C D-->
3. Match D. ACD has length three, equal to the entire shorter string, so it is optimal. <!--3d row +A ~B +C +D-->

## Second example

### A gap is allowed

4. Both strings begin with B. Advance both positions after taking it. <!--3d row *B A C-->
5. The next letter of the shorter string is C. Skip A without losing the matched B. <!--3d row +B ~A C-->
6. Matching C uses all of the shorter string. No longer common subsequence can exist. <!--3d row +B ~A +C-->

## Python example

```python
a, b = "ABCD", "ACD"
prev = [0] * (len(b) + 1)
for x in a:
    row = [0]
    for j, y in enumerate(b):
        row.append(prev[j] + 1 if x == y else max(row[-1], prev[j+1]))
    prev = row
print(prev[-1])  # 3
```

## Cost

O(mn) time and O(n) rolling row space.

## Practice

Fill the prefix table for “AB” and “CAB”. Which two diagonal moves extend the answer?
