# DP patterns — Space Optimization

## Key idea

If a recurrence uses only two preceding states, reuse two variables and discard older answers.

## Reasoning

A state can be discarded only after its last dependent calculation has read it. For Fibonacci, the next answer depends on two consecutive values, so two saved variables and an ordered update replace the entire table.

## Worked example

1. Store F0 and F1 instead of a whole table. <!--3d row *0 *1-->
2. Compute their sum first, then shift the pair to F1 and F2. <!--3d row *1 +1-->
3. Shift again using the two saved values. <!--3d row *1 +2-->
4. The pair now holds F3 and F4. No earlier result is needed. <!--3d row *2 +3-->

## Second example

### Avoid an overwrite

5. Compute the next Fibonacci pair. The next sum must use the original values of both variables. <!--3d row *2 *3-->
6. Save the sum before overwriting a. Assigning a to 3 first would give the incorrect sum 6. <!--3d row 2 3 *5-->
7. Shift b into a and the saved sum into b. The number of live values stays constant. <!--3d row +3 +5-->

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

Compute F(6) with two variables. Record the pair before every update.
