# Strings — Sliding Window

## Key idea

For a substring without repetition, move the left boundary beyond the previous occurrence of a duplicate.

## Reasoning

Keep the most recent index of each character. When it repeats inside the current window, move left one past its last occurrence. Taking the maximum with the current left edge prevents an old occurrence from undoing progress.

## Worked example

1. Begin with a one-character window. <!--3d row *a b b c d-->
2. Extend to ab. Both characters are unique. <!--3d row *a *b b c d-->
3. The next b repeats. Move the start past the first b. <!--3d row ~a ~b *b c d-->
4. Append c and d. The longest distinct substring is bcd, of length three. <!--3d row ~a ~b +b +c +d-->

## Second example

### A duplicate outside

5. The first two letters of “abba” are distinct. Save their most recent positions. <!--3d row *a *b b a-->
6. The repeated b forces the start past index 1, removing both earlier characters. <!--3d row ~a ~b *b a-->
7. The previous a is outside the window. Moving backward would reintroduce a repeated b, so the best length stays two. <!--3d row ~a ~b +b +a-->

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

Trace the longest distinct substring of “dvdf”. Record left after each character.
