# Strings — Interview Questions

## Key idea

Explain your choice aloud. What condition makes each move safe, and when would it fail?

A palindrome reads identically from both ends. A single mismatch disproves it.

## Worked example

1. Compare the two outer r characters. They match. <!--3d row *r a d a *r-->
2. Move inward and compare the two a characters. <!--3d row +r *a d *a +r-->
3. Only d remains. A middle character always matches itself, so radar is a palindrome. <!--3d row +r +a +d +a +r-->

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

## Interview prompts

- What would you check before applying Palindrome?
- What changes if the input doubles?
- Which assumption would you test first?

## Practice

- Repeat the Palindrome example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
