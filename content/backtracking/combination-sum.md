# Backtracking — Combination Sum

## Key idea

With positive candidates, subtract each chosen value from the remaining sum. Reuse the same or a later candidate to avoid duplicates.

## Reasoning

Track the remaining sum and the lowest candidate index allowed in the next call. Reusing the current index permits repeated values. Restricting future indices to the same or later candidates prevents rearrangements from being counted twice.

## Worked example

1. Form 7 from repeated choices of 2 and 3. <!--3d stack *7-->
2. Take 2. The remaining target is 5. <!--3d stack 7 *5-->
3. Take another 2. Three remains. <!--3d stack 7 5 *3-->
4. Take 3 to reach zero. Record [2, 2, 3] and backtrack. <!--3d stack 7 5 3 +0-->

## Second example

### Backtrack after failure

5. Use reusable candidates 2 and 3. Try smaller candidates first and keep choices in nondecreasing order. <!--3d stack *5-->
6. Three remains. Trying 2 again is allowed because this problem permits reuse. <!--3d stack 5 *3-->
7. Neither candidate fits the remaining one. Undo the most recent 2 and restore the remainder to three. <!--3d stack 5 3 ~1-->
8. The choices 2 and 3 meet the target. Record this combination once. <!--3d stack 5 3 +0-->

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

Find all unordered combinations of 2, 3 and 5 that sum to 8 when reuse is allowed.
