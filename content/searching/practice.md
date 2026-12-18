# Searching — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

When feasibility changes only once from false to true, binary search can find the smallest feasible answer.

## Worked example

1. Find the smallest daily capacity to ship six identical boxes in two days. Capacity 3 fits six, so remember it. <!--3d row 1 2 *3 4 5 6-->
2. Search smaller capacities. One per day ships only two boxes. <!--3d row *1 2 +3 ~4 ~5 ~6-->
3. Two per day moves four boxes and also fails. <!--3d row ~1 *2 +3 ~4 ~5 ~6-->
4. No smaller capacity works. The saved candidate 3 is optimal. <!--3d row ~1 ~2 +3 ~4 ~5 ~6-->

## Python example

```python
def minimum_feasible(low, high, is_feasible):
    """Return the smallest value in [low, high] that passes is_feasible."""
    answer = None

    while low <= high:
        middle = low + (high - low) // 2
        if is_feasible(middle):
            answer = middle
            high = middle - 1
        else:
            low = middle + 1

    return answer
print(minimum_feasible(1, 6, lambda x: 2 * x >= 6))  # 3
```

## Cost

O(log R) feasibility checks over R candidate values.

## Practice

- Repeat the Binary Search On Answer example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
