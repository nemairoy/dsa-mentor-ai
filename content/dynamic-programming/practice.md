# Dynamic Programming — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

For each length keep the smallest possible tail of an increasing subsequence.

## Worked example

1. Read 3 from [3, 1, 5, 2, 6]. The first tail is 3. <!--3d row *3-->
2. Replace 3 by 1, leaving more room for growth. <!--3d row *1-->
3. Five extends the tail list to length two. <!--3d row 1 *5-->
4. Two lowers the second tail without changing its length. <!--3d row 1 *2-->
5. Six extends the list again. The longest strictly increasing length is three. <!--3d row +1 +2 +6-->

## Python example

```python
from bisect import bisect_left
tails = []
for x in [3, 1, 5, 2, 6]:
    i = bisect_left(tails, x)
    if i == len(tails):
        tails.append(x)
    else:
        tails[i] = x
print(len(tails))  # 3
```

## Cost

O(n log n) time and O(n) space with binary search.

## Practice

- Repeat the LIS example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
