# Dynamic programming — Tabulation

## Key idea

Tabulation fills states in dependency order, starting from known base values.

## Reasoning

A table must be filled in dependency order. Seed the boundary states, then compute each later answer from entries that are already known. Drawing arrows from dependencies to results helps decide the direction of the loops.

## Worked example

1. Count ways to climb using one or two steps. Heights zero and one each have one way. <!--3d row +1 +1 · · ·-->
2. Height two can be reached from zero or one, giving two ways. <!--3d row 1 1 *2 · ·-->
3. Height three has 1 + 2 = 3 ways. <!--3d row 1 1 2 *3 ·-->
4. Height four has 2 + 3 = 5 ways. <!--3d row 1 1 2 3 +5-->

## Second example

### Blocked stairs

5. Climb one or two steps at a time but forbid landing on stair two. The empty path and first stair each have one way. <!--3d row +1 +1 ~0 · ·-->
6. At stair three, only the two-step jump from stair one contributes. <!--3d row 1 *1 ~0 *1 ·-->
7. Only the route through stair three reaches four. Filling left to right makes each dependency available. <!--3d row 1 1 ~0 +1 *1-->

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

Write the first five entries for climbing stairs with one- or two-step jumps. Begin with one way to stay at zero.
