# Backtracking — Combination Sum

## Key idea

With positive candidates, subtract each chosen value from the remaining sum. Reuse the same or a later candidate to avoid duplicates.

## Worked example

1. Form 7 from repeated choices of 2 and 3. <!--3d stack *7-->
2. Take 2. The remaining target is 5. <!--3d stack 7 *5-->
3. Take another 2. Three remains. <!--3d stack 7 5 *3-->
4. Take 3 to reach zero. Record [2, 2, 3] and backtrack. <!--3d stack 7 5 3 +0-->

## Python example

```python
def combinations(target, choices=(2, 3)):
    if target == 0:
        yield []
    for i, x in enumerate(choices):
        if x <= target:
            for rest in combinations(target-x, choices[i:]):
                yield [x] + rest
print(list(combinations(7)))  # [[2, 2, 3]]
```

## Cost

Exponential search in the worst case and depth at most target divided by the smallest positive choice.

## Practice

- Repeat the Combination Sum example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
