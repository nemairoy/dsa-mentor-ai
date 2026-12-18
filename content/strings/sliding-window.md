# Strings — Sliding Window

## Key idea

For a substring without repetition, move the left boundary beyond the previous occurrence of a duplicate.

## Worked example

1. Begin with a one-character window. <!--3d row *a b b c d-->
2. Extend to ab. Both characters are unique. <!--3d row *a *b b c d-->
3. The next b repeats. Move the start past the first b. <!--3d row ~a ~b *b c d-->
4. Append c and d. The longest distinct substring is bcd, of length three. <!--3d row ~a ~b +b +c +d-->

## Python example

```python
last = {}
left = best = 0
for right, ch in enumerate("abbcd"):
    left = max(left, last.get(ch, -1) + 1)
    last[ch] = right
    best = max(best, right - left + 1)
print(best)  # 3
```

## Cost

O(n) expected time and O(k) space for k distinct characters.

## Practice

- Repeat the Sliding Window example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
