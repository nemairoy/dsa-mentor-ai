# Strings — Revision Summary

## Key idea

Reconstruct the example from memory. Compare your final answer with the last step.

A traversal can count vowels without building a second string.

## Worked example

1. Start the vowel count at zero. Skip c. <!--3d row *c o d e-->
2. The letter o is a vowel, so the count becomes one. <!--3d row ~c *o d e-->
3. Skip the consonant d without resetting the count. <!--3d row ~c +o *d e-->
4. The last vowel e brings the total to two. <!--3d row ~c +o ~d +e-->

## Python example

```python
print(sum(ch in "aeiou" for ch in "code"))  # 2
```

## Cost

O(n) time and O(1) extra space.

## Review the chapter

- A character array gives each character its own editable position.
- A traversal can count vowels without building a second string.
- Store one counter per distinct character and increment it on every occurrence.
- Reverse a character array by swapping opposite positions and moving inward.
- For a substring without repetition, move the left boundary beyond the previous occurrence of a duplicate.
- A palindrome reads identically from both ends. A single mismatch disproves it.
- Direct pattern matching checks each possible alignment until every character agrees.

## Practice

- Repeat the Traversal example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
