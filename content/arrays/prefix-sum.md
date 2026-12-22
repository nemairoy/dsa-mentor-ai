# Arrays — Prefix sums

## Key idea

Prefix sums turn a range sum into the difference between two cumulative totals.

## Reasoning

Define P[i] as the sum of the first i values. P[right + 1] includes the whole requested interval and everything before it. Subtract P[left] to cancel only the extra prefix.

## Worked example

1. Start with a zero sentinel before the input [3, 1, 4, 2]. <!--3d row *0 3 1 4 2-->
2. The first prefix has sum 3. <!--3d row +0 *3 1 4 2-->
3. Add 1 to get the sum of the first two values. <!--3d row +0 +3 *4 4 2-->
4. Add 4 to reach 8, then add the final 2. <!--3d row +0 +3 +4 *8 2-->
5. For indices 1 through 2, subtract prefix[1] from prefix[3]. The answer is 8 − 3 = 5. <!--3d row 0 +3 4 +8 10-->

## Second example

### A range starting at zero

6. Build prefix sums for 6, −2 and 5. We want the sum through input index 1. <!--3d row *0 6 -2 5-->
7. The cumulative sum can decrease when a negative value enters. <!--3d row +0 +6 *4 5-->
8. Index 0 has no earlier items. A leading zero makes the standard subtraction work at this boundary. <!--3d row *0 6 *4 +9-->

## Python example

```python
prefix = [0]
for value in [3, 1, 4, 2]:
    prefix.append(prefix[-1] + value)
left, right = 1, 2
print(prefix[right + 1] - prefix[left])  # 5
```

## Cost

O(n) preprocessing and space, then O(1) per query.

## Practice

Build the prefix table for [5, −1, 3, 2] and sum indices 1 through 3.
