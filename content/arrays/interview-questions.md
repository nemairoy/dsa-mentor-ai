# Arrays — Interview Questions

## Key idea

Explain your choice aloud. What condition makes each move safe, and when would it fail?

Prefix sums turn a range sum into the difference between two cumulative totals.

## Worked example

1. Start with a zero sentinel before the input [3, 1, 4, 2]. <!--3d row *0 3 1 4 2-->
2. The first prefix has sum 3. <!--3d row +0 *3 1 4 2-->
3. Add 1 to get the sum of the first two values. <!--3d row +0 +3 *4 4 2-->
4. Add 4 to reach 8, then add the final 2. <!--3d row +0 +3 +4 *8 2-->
5. For indices 1 through 2, subtract prefix[1] from prefix[3]. The answer is 8 − 3 = 5. <!--3d row 0 +3 4 +8 10-->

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

## Interview prompts

- What would you check before applying Prefix Sum?
- What changes if the input doubles?
- Which assumption would you test first?

## Practice

- Repeat the Prefix Sum example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
