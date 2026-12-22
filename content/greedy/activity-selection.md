# Greedy algorithms — Activity Selection

## Key idea

Select the maximum number of non-overlapping activities by increasing finish time.

## Reasoning

Sort activities by increasing finish time. Keep the end of the last accepted interval and accept the next compatible start. With half-open intervals, equality at a shared endpoint is compatible.

## Worked example

1. Choose [1, 2) first. Set the free time to 2. <!--3d row *1–2 1–4 3–5 5–6-->
2. Skip the second activity, which starts too early. Choose [3, 5). <!--3d row +1–2 ~1–4 *3–5-->
3. Choose [5, 6) at the exact boundary. Three activities fit. <!--3d row +1–2 ~1–4 +3–5 +5–6-->

## Second example

### Unsorted requests

4. Requests arrive out of order. Sort by finishing time and choose the interval ending at 2. <!--3d row 4–7 *0–2 1–5 2–4-->
5. The next interval may start exactly when the previous one ends. Accept it and move the free time to 4. <!--3d row +0–2 *2–4 1–5 4–7-->
6. The activity beginning at 1 conflicts with the chosen schedule. The final request starts at 4 and fits. <!--3d row +0–2 +2–4 ~1–5 +4–7-->

## Python example

```python
activities = [(1, 2), (1, 4), (3, 5), (5, 6)]
end, count = -float("inf"), 0
for start, finish in sorted(activities, key=lambda a: a[1]):
    if start >= end:
        count += 1
        end = finish
print(count)  # 3
```

## Cost

O(n log n) time including sorting.

## Practice

Schedule [0, 2), [1, 3), [2, 5) and [4, 6). Show the free time after each accepted activity.
