# Strings — Two pointers

## Key idea

Reverse a character array by swapping opposite positions and moving inward.

## Reasoning

A character at index i belongs at index n − 1 − i after reversal. Exchanging these positions fixes both at once. Move inward to avoid touching the same pair twice.

## Worked example

1. Start with the first and last characters of code. <!--3d row *c o d *e-->
2. Swap c with e. Only the two middle characters remain. <!--3d row +e *o *d +c-->
3. Swap o with d. The pointers cross and the reversed word is edoc. <!--3d row +e +d +o +c-->

## Second example

### Reverse an odd word

4. Reverse “sun” by exchanging the two outer characters. <!--3d row *s u *n-->
5. After one exchange, both pointers reach u. A character at the middle maps to itself. <!--3d row +n *u +s-->
6. The loop runs only while left is smaller than right. All three characters are now in place. <!--3d row +n +u +s-->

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

Reverse “trace” on paper. Which character maps to itself?
