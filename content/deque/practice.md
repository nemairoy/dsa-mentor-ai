# Deque — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

Keep candidate indices in decreasing value order. The front gives the maximum and expired indices leave from the front.

## Worked example

1. Use width three. After reading 4 and 2 the deque holds indices [0, 1]. <!--3d row *4 2 3 1 5-->
2. Three dominates 2. Keep [0, 2], giving maximum 4. <!--3d row +4 ~2 *3 1 5-->
3. Index 0 expires. Keep [2, 3], giving maximum 3. <!--3d row ~4 2 +3 *1 5-->
4. Five dominates both candidates. The three window maxima are [4, 3, 5]. <!--3d row ~4 ~2 ~3 ~1 +5-->

## Python example

```python
from collections import deque
a, k, q, answer = [4, 2, 3, 1, 5], 3, deque(), []
for i, value in enumerate(a):
    while q and q[0] <= i - k:
        q.popleft()
    while q and a[q[-1]] <= value:
        q.pop()
    q.append(i)
    if i >= k - 1:
        answer.append(a[q[0]])
print(answer)  # [4, 3, 5]
```

## Cost

O(n) time and O(k) space for window width k.

## Practice

- Repeat the Sliding Window Maximum example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
