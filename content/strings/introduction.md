# Strings — Introduction

## Key idea

Trace the first move and identify the rule behind it.

A character array gives each character its own editable position.

## Worked example

1. Split the word cat into three characters. <!--3d row *c a t-->
2. Replace the character at index 0 with b. <!--3d row *b a t-->
3. Join the characters to obtain bat. The original string can stay unchanged. <!--3d row +b +a +t-->

## Python example

```python
chars = list("cat")
chars[0] = "b"
print("".join(chars))  # bat
```

## Cost

O(n) time and space to copy n characters.

## What comes next

- Traversal — A traversal can count vowels without building a second string.
- Frequency Counting — Store one counter per distinct character and increment it on every occurrence.
- Two Pointer — Reverse a character array by swapping opposite positions and moving inward.
- Sliding Window — For a substring without repetition, move the left boundary beyond the previous occurrence of a duplicate.
- Palindrome — A palindrome reads identically from both ends. A single mismatch disproves it.
- Pattern Matching — Direct pattern matching checks each possible alignment until every character agrees.

## Practice

- Repeat the Character Arrays example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
