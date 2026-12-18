# Dynamic Programming — Tabulation

## Key idea

Tabulation fills states in dependency order, starting from known base values.

## Worked example

1. Count ways to climb using one or two steps. Heights zero and one each have one way. <!--3d row +1 +1 · · ·-->
2. Height two can be reached from zero or one, giving two ways. <!--3d row 1 1 *2 · ·-->
3. Height three has 1 + 2 = 3 ways. <!--3d row 1 1 2 *3 ·-->
4. Height four has 2 + 3 = 5 ways. <!--3d row 1 1 2 3 +5-->

## Python example

```python
ways = [1, 1]
for i in range(2, 5):
    ways.append(ways[i-1] + ways[i-2])
print(ways[4])  # 5
```

## Cost

O(n) time and O(n) table space.

## Practice

- Repeat the Tabulation example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
