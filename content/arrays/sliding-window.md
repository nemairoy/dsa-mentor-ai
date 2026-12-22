# Arrays — Sliding Window

## Key idea

A fixed-size window keeps its sum by subtracting the outgoing value and adding the incoming one.

## Reasoning

Neighboring windows of width k share k − 1 entries. Reuse that overlap by removing one value and adding one value. Track the best sum separately because a later shift can decrease the total.

## Worked example

1. The first three values sum to 8. Keep 8 as the best so far. <!--3d row *2 *1 *5 3 4-->
2. Slide right. Subtract 2 and add 3 to get 9. <!--3d row ~2 *1 *5 *3 4-->
3. Subtract 1 and add 4 to get 12. The final window has the largest sum. <!--3d row ~2 ~1 +5 +3 +4-->

## Second example

### All negative windows

4. Use width two. A starting best of zero would beat every possible answer without belonging to a window. <!--3d row *-5 *-2 -1 -6-->
5. Dropping −5 raises the sum. Adding −1 leaves a better window of −3. <!--3d row ~-5 *-2 *-1 -6-->
6. The last window falls short. A sliding sum tracks the current window independently of the best. <!--3d row ~-5 -2 *-1 *-6-->
7. Indices 1 and 2 give the largest sum even though every input value is negative. <!--3d row ~-5 +-2 +-1 ~-6-->

## Python example

```python
items, k = [2, 1, 5, 3, 4], 3
window = best = sum(items[i] for i in range(k))
for i in range(k, len(items)):
    window += items[i] - items[i - k]
    best = max(best, window)
print(best)  # 12
```

## Cost

O(n) time and O(1) extra space.

## Practice

Find the best width-two sum in [−2, 4, 3, −5]. Write each outgoing and incoming value.
