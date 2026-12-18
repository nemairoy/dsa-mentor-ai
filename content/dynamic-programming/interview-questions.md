# Dynamic Programming — Interview Questions

## Key idea

Explain your choice aloud. What condition makes each move safe, and when would it fail?

Longest common subsequence preserves order but permits gaps. Matching characters extend a diagonal result.

## Worked example

1. Compare ABCD with ACD. A matches the first character. <!--3d row *A B C D-->
2. Skip B. Matching C extends the common subsequence to AC. <!--3d row +A ~B *C D-->
3. Match D. ACD has length three, equal to the entire shorter string, so it is optimal. <!--3d row +A ~B +C +D-->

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

## Interview prompts

- What would you check before applying LCS?
- What changes if the input doubles?
- Which assumption would you test first?

## Practice

- Repeat the LCS example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
