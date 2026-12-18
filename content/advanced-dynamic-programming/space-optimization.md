# Advanced Dynamic Programming — Space Optimization

## Key idea

If a recurrence uses only two preceding states, reuse two variables and discard older answers.

## Worked example

1. Store F0 and F1 instead of a whole table. <!--3d row *0 *1-->
2. Compute their sum first, then shift the pair to F1 and F2. <!--3d row *1 +1-->
3. Shift again using the two saved values. <!--3d row *1 +2-->
4. The pair now holds F3 and F4. No earlier result is needed. <!--3d row *2 +3-->

## Python example

```python
a, b = 0, 1
for _ in range(3):
    a, b = b, a + b
print(b)  # 3
```

## Cost

O(n) time and O(1) auxiliary space.

## Practice

- Repeat the Space Optimization example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
