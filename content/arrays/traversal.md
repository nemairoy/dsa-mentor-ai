# Arrays — Traversal

## Key idea

Traversal visits every position once. Keep a running sum to avoid rereading the prefix.

## Worked example

1. Initialize the sum to zero and add 4. <!--3d row *4 8 2 5-->
2. Add 8 to the prefix sum of 4 to get 12. <!--3d row +4 *8 2 5-->
3. Add 2 to get 14. The final slot is still unread. <!--3d row +4 +8 *2 5-->
4. Add 5 to finish with 19 after four visits. <!--3d row +4 +8 +2 +5-->

## Python example

```python
total = 0
for value in [4, 8, 2, 5]:
    total += value
print(total)  # 19
```

## Cost

O(n) time and O(1) extra space.

## Practice

- Repeat the Traversal example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
