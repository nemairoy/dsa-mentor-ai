# Strings — Traversal

## Key idea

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

## Practice

- Repeat the Traversal example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
