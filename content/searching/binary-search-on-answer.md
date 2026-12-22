# Searching — Binary search on the answer

## Key idea

When feasibility changes only once from false to true, binary search can find the smallest feasible answer.

## Reasoning

Search over candidate answers when feasibility changes once from false to true. A working candidate gives an upper limit. A failed candidate rules out every smaller one, leaving the first feasible value at the boundary.

## Worked example

1. Find the smallest daily capacity to ship six identical boxes in two days. Capacity 3 fits six, so remember it. <!--3d row 1 2 *3 4 5 6-->
2. Search smaller capacities. One per day ships only two boxes. <!--3d row *1 2 +3 ~4 ~5 ~6-->
3. Two per day moves four boxes and also fails. <!--3d row ~1 *2 +3 ~4 ~5 ~6-->
4. No smaller capacity works. The saved candidate 3 is optimal. <!--3d row ~1 ~2 +3 ~4 ~5 ~6-->

## Second example

### Round the capacity up

5. Capacity three works for five identical boxes. Save it and search for a smaller feasible capacity. <!--3d row 1 2 *3 4 5-->
6. One box per day cannot finish the job. Raise the minimum to two. <!--3d row *1 2 +3 ~4 ~5-->
7. Two fails as well. Three is the smallest whole capacity that meets the deadline. <!--3d row ~1 *2 +3 ~4 ~5-->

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

With three days to ship eight identical boxes, find the minimum whole daily capacity.
