# Strings — Palindrome

## Key idea

A palindrome reads identically from both ends. A single mismatch disproves it.

## Reasoning

Every mirrored pair must agree. One mismatch is sufficient to stop, while a complete pass through half the word verifies all pairs. A central character always matches itself.

## Worked example

1. Compare the two outer r characters. They match. <!--3d row *r a d a *r-->
2. Move inward and compare the two a characters. <!--3d row +r *a d *a +r-->
3. Only d remains. A middle character always matches itself, so radar is a palindrome. <!--3d row +r +a +d +a +r-->

## Second example

### A hidden mismatch

4. The outside pair agrees. That alone cannot establish that the entire word is a palindrome. <!--3d row *a b c *a-->
5. Move both pointers inward. Characters at mirrored indices 1 and 2 differ. <!--3d row +a *b *c +a-->
6. A single mirrored mismatch disproves symmetry. No more comparisons can repair it. <!--3d row ~a *b *c ~a-->

## Python example

```python
def palindrome(s):
    left, right = 0, len(s) - 1
    while left < right:
        if s[left] != s[right]:
            return False
        left += 1
        right -= 1
    return True
print(palindrome("radar"))  # True
```

## Cost

O(n) time and O(1) extra space.

## Practice

Compare “noon” with “node”. Which mirrored pair first distinguishes the results?
