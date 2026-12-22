# Dynamic programming — Longest increasing subsequence (LIS)

## Key idea

For each length keep the smallest possible tail of an increasing subsequence.

## Reasoning

Store the smallest tail found for each increasing length. Replacing a tail by a smaller value leaves more room for later growth. For a strictly increasing answer, replace the first tail greater than or equal to the new value.

## Worked example

1. Read 3 from [3, 1, 5, 2, 6]. The first tail is 3. <!--3d row *3-->
2. Replace 3 by 1, leaving more room for growth. <!--3d row *1-->
3. Five extends the tail list to length two. <!--3d row 1 *5-->
4. Two lowers the second tail without changing its length. <!--3d row 1 *2-->
5. Six extends the list again. The longest strictly increasing length is three. <!--3d row +1 +2 +6-->

## Second example

### A repeated value

6. Scan 2, 2, 3 for a strictly increasing subsequence. Two is the first possible tail. <!--3d row *2-->
7. The next 2 cannot extend a strict increase. It replaces the equal tail without adding a slot. <!--3d row +2 *2-->
8. Three exceeds the only tail, so append it. The longest strictly increasing length is two. <!--3d row +2 ~2 +3-->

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

Process [4, 1, 3, 2, 5] and write the tails after each input. Which update preserves the length?
