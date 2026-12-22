# Double-ended queues — Sliding Window Maximum

## Key idea

Keep candidate indices in decreasing value order. The front gives the maximum and expired indices leave from the front.

## Reasoning

Store indices in order of arrival and keep their values decreasing. Expire old indices from the front and discard weaker candidates from the back. The newest equally large value can survive longer than an older copy.

## Worked example

1. Use width three. After reading 4 and 2 the deque holds indices [0, 1]. <!--3d row *4 2 3 1 5-->
2. Three dominates 2. Keep [0, 2], giving maximum 4. <!--3d row +4 ~2 *3 1 5-->
3. Index 0 expires. Keep [2, 3], giving maximum 3. <!--3d row ~4 2 +3 *1 5-->
4. Five dominates both candidates. The three window maxima are [4, 3, 5]. <!--3d row ~4 ~2 ~3 ~1 +5-->

## Second example

### Tied maxima

5. Scan two equal fives. The newer one lasts longer in future windows, so discard the older index from the candidate deque. <!--3d row *5a *5b 2 1-->
6. Index 0 expires. The newer five still dominates the incoming 2, which waits behind it. <!--3d row ~5a +5b *2 1-->
7. When index 1 leaves the window, index 2 becomes the front. The last maximum drops to 2. <!--3d row ~5a ~5b +2 *1-->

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

Find the maximum of every width-three window of [2, 5, 5, 1, 3]. Show where the older 5 expires.
