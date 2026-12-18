# Arrays — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

A fixed-size window keeps its sum by subtracting the outgoing value and adding the incoming one.

## Worked example

1. The first three values sum to 8. Keep 8 as the best so far. <!--3d row *2 *1 *5 3 4-->
2. Slide right. Subtract 2 and add 3 to get 9. <!--3d row ~2 *1 *5 *3 4-->
3. Subtract 1 and add 4 to get 12. The final window has the largest sum. <!--3d row ~2 ~1 +5 +3 +4-->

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

- Repeat the Sliding Window example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
