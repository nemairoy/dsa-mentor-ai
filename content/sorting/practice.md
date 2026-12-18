# Sorting — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

Stability preserves the order of equal keys. In-place describes memory usage, a separate property.

## Worked example

1. Two records have key 2. Record a starts before b. <!--3d row *2a 1 *2b-->
2. Insert the smaller key 1 before both equal keys by shifting 2a right. <!--3d row 2a *1 2b-->
3. Record a still precedes b. This insertion used one saved key and preserved stability. <!--3d row +1 +2a +2b-->

## Python example

```python
records = [(2, "a"), (1, "x"), (2, "b")]
records.sort(key=lambda record: record[0])
print(records)  # [(1, 'x'), (2, 'a'), (2, 'b')]
```

## Cost

O(n) extra space for a typical buffered merge, O(1) for in-place insertion.

## Practice

- Repeat the Stability And In Place example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
