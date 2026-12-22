# Strings — Traversal

## Key idea

A traversal can count vowels without building a second string.

## Reasoning

Choose the rule for a character before the scan. Each position contributes zero or one to a vowel counter. Repeated letters count separately, and handling uppercase letters requires an explicit normalization choice.

## Worked example

1. Start the vowel count at zero. Skip c. <!--3d row *c o d e-->
2. The letter o is a vowel, so the count becomes one. <!--3d row ~c *o d e-->
3. Skip the consonant d without resetting the count. <!--3d row ~c +o *d e-->
4. The last vowel e brings the total to two. <!--3d row ~c +o ~d +e-->

## Second example

### Consecutive vowels

5. Count vowels in “see”. The first character fails the membership test. <!--3d row *s e e-->
6. The second letter is a vowel. Increment the total once. <!--3d row ~s *e e-->
7. The next e occupies a different position. Count it again even though the letter repeats. <!--3d row ~s +e +e-->

## Python example

```python
print(sum(ch in "aeiou" for ch in "code"))  # 2
```

## Cost

O(n) time and O(1) extra space.

## Practice

Count lowercase vowels in “idea” and decide how the result changes for “IDEA”.
