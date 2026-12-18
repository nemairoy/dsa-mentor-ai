# Strings — Two Pointer

## Key idea

Reverse a character array by swapping opposite positions and moving inward.

## Worked example

1. Start with the first and last characters of code. <!--3d row *c o d *e-->
2. Swap c with e. Only the two middle characters remain. <!--3d row +e *o *d +c-->
3. Swap o with d. The pointers cross and the reversed word is edoc. <!--3d row +e +d +o +c-->

## Python example

```python
chars = list("code")
left, right = 0, len(chars) - 1
while left < right:
    chars[left], chars[right] = chars[right], chars[left]
    left += 1
    right -= 1
print("".join(chars))  # edoc
```

## Cost

O(n) time and O(1) extra space for a mutable buffer.

## Practice

- Repeat the Two Pointer example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
